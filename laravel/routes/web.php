<?php
use Illuminate\Support\Facades\{Route,DB,Hash};
use Illuminate\Http\Request;
use App\Studio;

// Web middleware session aur CSRF token verify karta hai.
Route::get('/', fn() => Studio::page('index'));
Route::get('/portal.html', fn() => Studio::page('portal'));
Route::view('/login','login');
Route::post('/login', function (Request $request) {
    $data = $request->validate(['email'=>'required|email','password'=>'required|string|max:72']);
    $account = DB::table('accounts')->where('email',strtolower($data['email']))->first();
    if (!$account || !Hash::check($data['password'],$account->password)) {
        return back()->withErrors(['email'=>'Check your login details.']);
    }
    $request->session()->regenerate();
    $request->session()->put('account',$account->id);
    return redirect('/portal.html');
})->middleware('throttle:6,1,login');
Route::post('/logout', function (Request $request) {
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/');
});
Route::post('/api/enquiry',[Studio::class,'submit'])->middleware('throttle:5,10,enquiry');
Route::get('/api/dashboard',[Studio::class,'dashboard']);
Route::post('/api/{operation}',[Studio::class,'change'])->whereIn('operation',['plan','erase','team']);
