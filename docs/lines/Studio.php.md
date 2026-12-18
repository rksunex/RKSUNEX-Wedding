# Studio.php

Controller mein request aane se response jaane tak ka flow.

[Sab files](README.md) · [Source code](../../laravel/app/Studio.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/app/Studio.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/app/Studio.php#L2) | <code>namespace App;</code> | App namespace class ko Composer ke App folder se jodta hai. |
| [3](../../laravel/app/Studio.php#L3) | <code>use Illuminate\Http\Request;</code> | Laravel Request se form, headers aur session padhenge. |
| [4](../../laravel/app/Studio.php#L4) | <code>use Illuminate\Support\Facades\DB;</code> | Laravel ka DB facade query builder tak pahunch deta hai. |
| [5](../../laravel/app/Studio.php#L5) | <code>use Illuminate\Support\Str;</code> | Str class se unique reference banega. |
| [6](../../laravel/app/Studio.php#L6) | <code></code> | Do hisson ke beech padhne ka gap. |
| [7](../../laravel/app/Studio.php#L7) | <code>final class Studio</code> | Apni class Studio hai. Final lagane par doosri class isko extend nahi kar sakti. |
| [8](../../laravel/app/Studio.php#L8) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [9](../../laravel/app/Studio.php#L9) | <code>// Laravel aur live Worker same HTML use karte hain. Yahan CSRF token aur local login mode jodte hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [10](../../laravel/app/Studio.php#L10) | <code>public static function page(string $name)</code> | Apna static method page route se bina object banaye call hota hai. |
| [11](../../laravel/app/Studio.php#L11) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [12](../../laravel/app/Studio.php#L12) | <code>$html = file_get_contents(base_path("../studio/public/$name.html"));</code> | PHP file_get_contents shared HTML padhta hai. Naam route mein fixed hai, URL ka arbitrary path yahan mat dena. |
| [13](../../laravel/app/Studio.php#L13) | <code>$meta = '&lt;meta name="csrf-token" content="'.e(csrf_token()).'"&gt;';</code> | Laravel csrf_token session ka token deta hai. e usko HTML attribute ke liye escape karta hai. |
| [14](../../laravel/app/Studio.php#L14) | <code>return response(str_replace('&lt;/head&gt;', $meta.'&lt;/head&gt;', $html))-&gt;header('Cache-Control','private, no-store');</code> | PHP str_replace head mein token lagata hai. Private no-store se kisi aur ko cached token na mile. |
| [15](../../laravel/app/Studio.php#L15) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [16](../../laravel/app/Studio.php#L16) | <code></code> | Do hisson ke beech padhne ka gap. |
| [17](../../laravel/app/Studio.php#L17) | <code>public function submit(Request $request)</code> | Apna submit method hai. Laravel current request inject karta hai. |
| [18](../../laravel/app/Studio.php#L18) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [19](../../laravel/app/Studio.php#L19) | <code>$data = $request-&gt;validate([</code> | Validate se sirf allow ki hui fields milti hain. Invalid JSON request ke liye 422 milta hai. |
| [20](../../laravel/app/Studio.php#L20) | <code>'name'=&gt;'required&#124;string&#124;max:80',</code> | Name blank na ho aur 80 characters se zyada na ho. |
| [21](../../laravel/app/Studio.php#L21) | <code>'city'=&gt;'required&#124;string&#124;max:90',</code> | Venue ya city ki upper limit set hoti hai. |
| [22](../../laravel/app/Studio.php#L22) | <code>'phone'=&gt;['required','string','max:24','regex:/^\+?[0-9 ()-]+$/'],</code> | Phone string hai taaki + aur shuruaati zero bachein. Regex formatting characters allow karta hai. |
| [23](../../laravel/app/Studio.php#L23) | <code>'guests'=&gt;'required&#124;integer&#124;between:1,5000',</code> | Guest count integer 1 se 5000 ke beech rakho. |
| [24](../../laravel/app/Studio.php#L24) | <code>'date'=&gt;'required&#124;date_format:Y-m-d&#124;after_or_equal:'.now('Asia/Kolkata')-&gt;toDateString(),</code> | IST mein aaj ya uske baad ki sahi calendar date lo. |
| [25](../../laravel/app/Studio.php#L25) | <code>'tier'=&gt;'required&#124;in:Intimate,Signature,Royal,Bespoke',</code> | Package allowlist badle to config aur Worker bhi milao. |
| [26](../../laravel/app/Studio.php#L26) | <code>'note'=&gt;'nullable&#124;string&#124;max:700',</code> | Optional message ki lambai 700 tak hai. |
| [27](../../laravel/app/Studio.php#L27) | <code>'consent'=&gt;'accepted',</code> | Checkbox ka on ya accepted equivalent zaroori hai. |
| [28](../../laravel/app/Studio.php#L28) | <code>'fax'=&gt;'prohibited',</code> | Hidden bot trap mein value aayi to reject karo. |
| [29](../../laravel/app/Studio.php#L29) | <code>]);</code> | Array aur usko lene wali call poori hoti hai. |
| [30](../../laravel/app/Studio.php#L30) | <code>$phone = preg_replace('/[ ()-]/','',$data['phone']);</code> | PHP preg_replace spaces, brackets aur hyphen hata kar validation copy banata hai. |
| [31](../../laravel/app/Studio.php#L31) | <code>abort_unless(preg_match('/^\+?\d{8,15}$/D',$phone),422,'Invalid phone.');</code> | 8–15 digits aur optional starting + check karo. Invalid hone par request yahin roko. |
| [32](../../laravel/app/Studio.php#L32) | <code>$id = (string) Str::uuid();</code> | Laravel Str random UUID banata hai. String cast se reference JSON mein aasani se jaata hai. |
| [33](../../laravel/app/Studio.php#L33) | <code>DB::table('weddings')-&gt;insert([</code> | Weddings table mein ek row insert karo. Query builder values bind karta hai. |
| [34](../../laravel/app/Studio.php#L34) | <code>'id'=&gt;$id,</code> | Nayi row ki primary key wahi reference hai. |
| [35](../../laravel/app/Studio.php#L35) | <code>'visitor'=&gt;$request-&gt;session()-&gt;get('account'),</code> | Signed-in account ka session ID field se lo. Guest ka visitor null rahega. |
| [36](../../laravel/app/Studio.php#L36) | <code>'contact'=&gt;json_encode($data,JSON_THROW_ON_ERROR),</code> | Validated form ko JSON mein badlo. Encoding fail ho to exception milega. |
| [37](../../laravel/app/Studio.php#L37) | <code>'created'=&gt;now()-&gt;getTimestampMs(),</code> | Submission ka waqt milliseconds mein hai, JS Date isi unit ko padhta hai. |
| [38](../../laravel/app/Studio.php#L38) | <code>'plan'=&gt;json_encode(['stage'=&gt;'New','source'=&gt;'Website','followup'=&gt;now('Asia/Kolkata')-&gt;addDay()-&gt;toDateString()]),</code> | Nayi lead ki stage, source aur kal ki follow-up date set karo. |
| [39](../../laravel/app/Studio.php#L39) | <code>]);</code> | Array aur usko lene wali call poori hoti hai. |
| [40](../../laravel/app/Studio.php#L40) | <code>return response()-&gt;json(['id'=&gt;$id],201);</code> | HTTP 201 aur reference frontend ko wapas bhejo. |
| [41](../../laravel/app/Studio.php#L41) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [42](../../laravel/app/Studio.php#L42) | <code></code> | Do hisson ke beech padhne ka gap. |
| [43](../../laravel/app/Studio.php#L43) | <code>// Browser se bheje hue role ki jagah database se haq tay hota hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [44](../../laravel/app/Studio.php#L44) | <code>private function access(Request $request): array</code> | Private helper ek saath role aur restricted query deta hai. Isi ko read aur edit dono use karenge. |
| [45](../../laravel/app/Studio.php#L45) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [46](../../laravel/app/Studio.php#L46) | <code>$account = DB::table('accounts')-&gt;find($request-&gt;session()-&gt;get('account'));</code> | Server session ki account key se user khojo. |
| [47](../../laravel/app/Studio.php#L47) | <code>abort_unless($account,401);</code> | Account nahi mila to 401 bhejo. |
| [48](../../laravel/app/Studio.php#L48) | <code>$query = DB::table('weddings');</code> | Abhi sirf query tayyar hai, SQL result fetch nahi hua. |
| [49](../../laravel/app/Studio.php#L49) | <code>if ($account-&gt;owner) return ['owner',$query];</code> | Owner ke liye saare records query ho sakte hain. |
| [50](../../laravel/app/Studio.php#L50) | <code>if (DB::table('team')-&gt;where('email',$account-&gt;email)-&gt;exists()) {</code> | Email team table mein hai to planner ke rules lagte hain. |
| [51](../../laravel/app/Studio.php#L51) | <code>return ['team',$query-&gt;where('plan-&gt;assignee',$account-&gt;email)];</code> | JSON ke assignee ko email se match karo, planner doosre records tak nahi pahunchta. |
| [52](../../laravel/app/Studio.php#L52) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [53](../../laravel/app/Studio.php#L53) | <code>return ['client',$query-&gt;where('visitor',$account-&gt;id)];</code> | Client ke liye account ki apni visitor ID zaroori hai. |
| [54](../../laravel/app/Studio.php#L54) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [55](../../laravel/app/Studio.php#L55) | <code></code> | Do hisson ke beech padhne ka gap. |
| [56](../../laravel/app/Studio.php#L56) | <code>public function dashboard(Request $request)</code> | Apna dashboard GET handler React ke liye data taiyar karta hai. |
| [57](../../laravel/app/Studio.php#L57) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [58](../../laravel/app/Studio.php#L58) | <code>[$role,$query] = $this-&gt;access($request);</code> | PHP destructuring se access ke do results alag variables mein lo. |
| [59](../../laravel/app/Studio.php#L59) | <code>$team = $role==='owner' ? DB::table('team')-&gt;orderBy('name')-&gt;get() : [];</code> | Team ki email list sirf owner ko do. |
| [60](../../laravel/app/Studio.php#L60) | <code>$items = $query-&gt;select('id','created','revision','contact','plan')-&gt;latest('created')-&gt;limit(500)-&gt;get();</code> | Newest 500 records ke required columns hi padho. |
| [61](../../laravel/app/Studio.php#L61) | <code>foreach ($items as $item) {</code> | Har row par access ke hisaab se fields taiyar karo. |
| [62](../../laravel/app/Studio.php#L62) | <code>$item-&gt;contact = json_decode($item-&gt;contact);</code> | PHP json_decode contact ko object banata hai. |
| [63](../../laravel/app/Studio.php#L63) | <code>$plan = json_decode($item-&gt;plan,true);</code> | Doosra argument true hone se plan associative array banta hai. |
| [64](../../laravel/app/Studio.php#L64) | <code>if ($role!=='owner') unset($plan['expenses'],$plan['recognized']);</code> | Owner ke alawa expense aur earned revenue hatao. |
| [65](../../laravel/app/Studio.php#L65) | <code>if ($role==='client') unset($plan['notes'],$plan['vendors'],$plan['tasks'],$plan['assignee'],$plan['followup'],$plan['source']);</code> | Client ko staff ki private notes, tasks aur assignment nahi jaate. |
| [66](../../laravel/app/Studio.php#L66) | <code>$item-&gt;plan = $plan;</code> | Filtered plan ko row mein wapas rakho. |
| [67](../../laravel/app/Studio.php#L67) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [68](../../laravel/app/Studio.php#L68) | <code>return response()-&gt;json(compact('role','items','team'))-&gt;header('Cache-Control','private, no-store');</code> | PHP compact local variables ko unke naam se response mein jodta hai. Browser ko private data cache karne se roko. |
| [69](../../laravel/app/Studio.php#L69) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [70](../../laravel/app/Studio.php#L70) | <code></code> | Do hisson ke beech padhne ka gap. |
| [71](../../laravel/app/Studio.php#L71) | <code>public function change(Request $request,string $operation)</code> | Apna change method URL se operation aur body se changes leta hai. |
| [72](../../laravel/app/Studio.php#L72) | <code>{</code> | Upar declare ki gayi class ya method ka block khulta hai. |
| [73](../../laravel/app/Studio.php#L73) | <code>[$role,$query] = $this-&gt;access($request);</code> | Read jaisa hi row access edit par bhi lagao. |
| [74](../../laravel/app/Studio.php#L74) | <code>$owner = $role==='owner';</code> | Strict comparison ka boolean aage permissions ke liye reuse karo. |
| [75](../../laravel/app/Studio.php#L75) | <code>abort_unless($owner &#124;&#124; ($role==='team' &amp;&amp; $operation==='plan'),403);</code> | Team sirf plan edit kar sakti hai. Client ko 403 milega. |
| [76](../../laravel/app/Studio.php#L76) | <code>if ($operation==='team') {</code> | Team management ke liye owner ka alag branch hai. |
| [77](../../laravel/app/Studio.php#L77) | <code>$input = $request-&gt;validate(['email'=&gt;'required&#124;email&#124;max:180','name'=&gt;'required_unless:remove,true&#124;string&#124;max:80','remove'=&gt;'sometimes&#124;boolean']);</code> | Add ke liye naam aur email lo. Revoke mein email aur remove flag chahiye. |
| [78](../../laravel/app/Studio.php#L78) | <code>$email = strtolower($input['email']);</code> | Email ko lowercase mein rakhne se login comparison consistent rehta hai. |
| [79](../../laravel/app/Studio.php#L79) | <code>if ($request-&gt;boolean('remove')) DB::table('team')-&gt;where('email',$email)-&gt;delete();</code> | Remove par team access delete hota hai, account aur wedding records rehte hain. |
| [80](../../laravel/app/Studio.php#L80) | <code>else DB::table('team')-&gt;updateOrInsert(['email'=&gt;$email],['name'=&gt;$input['name']]);</code> | Email milne par display name badlo, warna team row banao. |
| [81](../../laravel/app/Studio.php#L81) | <code>return response()-&gt;json(['ok'=&gt;true]);</code> | Success bhejkar wedding edit wale code se pehle return karo. |
| [82](../../laravel/app/Studio.php#L82) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [83](../../laravel/app/Studio.php#L83) | <code>$request-&gt;validate(['id'=&gt;'required&#124;uuid','revision'=&gt;'required&#124;integer&#124;min:0']);</code> | Wedding pehchanne ke liye UUID aur purani revision required hain. |
| [84](../../laravel/app/Studio.php#L84) | <code>$query-&gt;where('id',$request-&gt;input('id'))-&gt;where('revision',$request-&gt;integer('revision'));</code> | ID ke saath version match karke stale writes roko. |
| [85](../../laravel/app/Studio.php#L85) | <code>if ($operation==='erase') {</code> | Delete sirf erase endpoint se hota hai. |
| [86](../../laravel/app/Studio.php#L86) | <code>abort_unless($query-&gt;delete(),409);</code> | Delete ne koi row affect nahi ki to conflict 409 hai. |
| [87](../../laravel/app/Studio.php#L87) | <code>return response()-&gt;json(['ok'=&gt;true]);</code> | Successful deletion acknowledge karo. |
| [88](../../laravel/app/Studio.php#L88) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [89](../../laravel/app/Studio.php#L89) | <code>$record = $query-&gt;first();</code> | Isi restricted query se pehli matching row lao. |
| [90](../../laravel/app/Studio.php#L90) | <code>abort_unless($record,409,'Reload the record.');</code> | Purana ya missing record ho to refresh ka signal do. |
| [91](../../laravel/app/Studio.php#L91) | <code>$rules = array_fill_keys(['notes','vendors','tasks','coordinator','schedule'],'nullable&#124;string&#124;max:1600');</code> | PHP array_fill_keys se ek hi text rule kai staff fields ke liye reuse karo. |
| [92](../../laravel/app/Studio.php#L92) | <code>$rules['followup'] = 'nullable&#124;date_format:Y-m-d';</code> | Follow-up blank ho sakti hai ya valid date honi chahiye. |
| [93](../../laravel/app/Studio.php#L93) | <code>if ($owner) {</code> | Agli fields sirf owner ko allow karo. |
| [94](../../laravel/app/Studio.php#L94) | <code>$rules += array_fill_keys(['quote','paid','refunds','recognized','expenses','booking'],'integer&#124;between:0,1000000000');</code> | Amounts ko whole rupees mein 0 se 100 crore ke beech rakho. |
| [95](../../laravel/app/Studio.php#L95) | <code>$rules += array_fill_keys(['proposal','invoice','source'],'nullable&#124;string&#124;max:1600');</code> | Proposal, invoice text aur source owner se lo. |
| [96](../../laravel/app/Studio.php#L96) | <code>$rules['stage'] = 'in:New,Contacted,Qualified,Negotiation,Won,Lost';</code> | Sales stage ko predefined values tak rakho. |
| [97](../../laravel/app/Studio.php#L97) | <code>$rules['assignee'] = 'nullable&#124;email&#124;exists:team,email';</code> | Planner ki email team table mein exist karni chahiye. |
| [98](../../laravel/app/Studio.php#L98) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [99](../../laravel/app/Studio.php#L99) | <code>$plan = array_replace(json_decode($record-&gt;plan,true),$request-&gt;validate($rules));</code> | PHP array_replace purane JSON mein sirf validated keys merge karta hai. Baaki values bachti hain. |
| [100](../../laravel/app/Studio.php#L100) | <code>abort_if(($plan['refunds']??0)&gt;($plan['paid']??0) &#124;&#124; ($plan['recognized']??0)&gt;($plan['booking']??0),422,'Check totals.');</code> | Refund received se aur recognized amount booking se bada ho to reject karo. Missing values 0 hain. |
| [101](../../laravel/app/Studio.php#L101) | <code>$saved = $query-&gt;update(['plan'=&gt;json_encode($plan,JSON_THROW_ON_ERROR),'revision'=&gt;$record-&gt;revision+1]);</code> | Purani revision ki condition ke saath plan save karo aur version ek badhao. |
| [102](../../laravel/app/Studio.php#L102) | <code>abort_unless($saved,409,'Another person edited this record.');</code> | Saath mein kisi aur ne save kar diya to 409. Unka data overwrite nahi hoga. |
| [103](../../laravel/app/Studio.php#L103) | <code>return response()-&gt;json(['ok'=&gt;true]);</code> | React ko save hone ki confirmation do. |
| [104](../../laravel/app/Studio.php#L104) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [105](../../laravel/app/Studio.php#L105) | <code>}</code> | Andar ka block yahan poora hota hai. |
