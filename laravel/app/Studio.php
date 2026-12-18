<?php
namespace App;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

final class Studio
{
    // Laravel aur live Worker same HTML use karte hain. Yahan CSRF token aur local login mode jodte hain.
    public static function page(string $name)
    {
        $html = file_get_contents(base_path("../studio/public/$name.html"));
        $meta = '<meta name="csrf-token" content="'.e(csrf_token()).'">';
        return response(str_replace('</head>', $meta.'</head>', $html))->header('Cache-Control','private, no-store');
    }

    public function submit(Request $request)
    {
        $data = $request->validate([
            'name'=>'required|string|max:80',
            'city'=>'required|string|max:90',
            'phone'=>['required','string','max:24','regex:/^\+?[0-9 ()-]+$/'],
            'guests'=>'required|integer|between:1,5000',
            'date'=>'required|date_format:Y-m-d|after_or_equal:'.now('Asia/Kolkata')->toDateString(),
            'tier'=>'required|in:Intimate,Signature,Royal,Bespoke',
            'note'=>'nullable|string|max:700',
            'consent'=>'accepted',
            'fax'=>'prohibited',
        ]);
        $phone = preg_replace('/[ ()-]/','',$data['phone']);
        abort_unless(preg_match('/^\+?\d{8,15}$/D',$phone),422,'Invalid phone.');
        $id = (string) Str::uuid();
        DB::table('weddings')->insert([
            'id'=>$id,
            'visitor'=>$request->session()->get('account'),
            'contact'=>json_encode($data,JSON_THROW_ON_ERROR),
            'created'=>now()->getTimestampMs(),
            'plan'=>json_encode(['stage'=>'New','source'=>'Website','followup'=>now('Asia/Kolkata')->addDay()->toDateString()]),
        ]);
        return response()->json(['id'=>$id],201);
    }

    // Browser se bheje hue role ki jagah database se haq tay hota hai.
    private function access(Request $request): array
    {
        $account = DB::table('accounts')->find($request->session()->get('account'));
        abort_unless($account,401);
        $query = DB::table('weddings');
        if ($account->owner) return ['owner',$query];
        if (DB::table('team')->where('email',$account->email)->exists()) {
            return ['team',$query->where('plan->assignee',$account->email)];
        }
        return ['client',$query->where('visitor',$account->id)];
    }

    public function dashboard(Request $request)
    {
        [$role,$query] = $this->access($request);
        $team = $role==='owner' ? DB::table('team')->orderBy('name')->get() : [];
        $items = $query->select('id','created','revision','contact','plan')->latest('created')->limit(500)->get();
        foreach ($items as $item) {
            $item->contact = json_decode($item->contact);
            $plan = json_decode($item->plan,true);
            if ($role!=='owner') unset($plan['expenses'],$plan['recognized']);
            if ($role==='client') unset($plan['notes'],$plan['vendors'],$plan['tasks'],$plan['assignee'],$plan['followup'],$plan['source']);
            $item->plan = $plan;
        }
        return response()->json(compact('role','items','team'))->header('Cache-Control','private, no-store');
    }

    public function change(Request $request,string $operation)
    {
        [$role,$query] = $this->access($request);
        $owner = $role==='owner';
        abort_unless($owner || ($role==='team' && $operation==='plan'),403);
        if ($operation==='team') {
            $input = $request->validate(['email'=>'required|email|max:180','name'=>'required_unless:remove,true|string|max:80','remove'=>'sometimes|boolean']);
            $email = strtolower($input['email']);
            if ($request->boolean('remove')) DB::table('team')->where('email',$email)->delete();
            else DB::table('team')->updateOrInsert(['email'=>$email],['name'=>$input['name']]);
            return response()->json(['ok'=>true]);
        }
        $request->validate(['id'=>'required|uuid','revision'=>'required|integer|min:0']);
        $query->where('id',$request->input('id'))->where('revision',$request->integer('revision'));
        if ($operation==='erase') {
            abort_unless($query->delete(),409);
            return response()->json(['ok'=>true]);
        }
        $record = $query->first();
        abort_unless($record,409,'Reload the record.');
        $rules = array_fill_keys(['notes','vendors','tasks','coordinator','schedule'],'nullable|string|max:1600');
        $rules['followup'] = 'nullable|date_format:Y-m-d';
        if ($owner) {
            $rules += array_fill_keys(['quote','paid','refunds','recognized','expenses','booking'],'integer|between:0,1000000000');
            $rules += array_fill_keys(['proposal','invoice','source'],'nullable|string|max:1600');
            $rules['stage'] = 'in:New,Contacted,Qualified,Negotiation,Won,Lost';
            $rules['assignee'] = 'nullable|email|exists:team,email';
        }
        $plan = array_replace(json_decode($record->plan,true),$request->validate($rules));
        abort_if(($plan['refunds']??0)>($plan['paid']??0) || ($plan['recognized']??0)>($plan['booking']??0),422,'Check totals.');
        $saved = $query->update(['plan'=>json_encode($plan,JSON_THROW_ON_ERROR),'revision'=>$record->revision+1]);
        abort_unless($saved,409,'Another person edited this record.');
        return response()->json(['ok'=>true]);
    }
}
