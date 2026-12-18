# web.php

URL ko code se milayein aur login ka session trace karein.

[Sab files](README.md) · [Source code](../../laravel/routes/web.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/routes/web.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/routes/web.php#L2) | <code>use Illuminate\Support\Facades\{Route,DB,Hash};</code> | Laravel ke routing, database aur password tools import karo. |
| [3](../../laravel/routes/web.php#L3) | <code>use Illuminate\Http\Request;</code> | Current HTTP request ka type import karo. |
| [4](../../laravel/routes/web.php#L4) | <code>use App\Studio;</code> | Apna controller yahan available bana do. |
| [5](../../laravel/routes/web.php#L5) | <code></code> | Do hisson ke beech padhne ka gap. |
| [6](../../laravel/routes/web.php#L6) | <code>// Web middleware session aur CSRF token verify karta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [7](../../laravel/routes/web.php#L7) | <code>Route::get('/', fn() =&gt; Studio::page('index'));</code> | Home par closure hamara page method index template ke saath chalata hai. |
| [8](../../laravel/routes/web.php#L8) | <code>Route::get('/portal.html', fn() =&gt; Studio::page('portal'));</code> | Desk ka HTML bhi isi method se CSRF token paata hai. |
| [9](../../laravel/routes/web.php#L9) | <code>Route::view('/login','login');</code> | GET login par Blade template dikhao. |
| [10](../../laravel/routes/web.php#L10) | <code>Route::post('/login', function (Request $request) {</code> | POST login anonymous PHP function ko email aur password bhejta hai. |
| [11](../../laravel/routes/web.php#L11) | <code>$data = $request-&gt;validate(['email'=&gt;'required&#124;email','password'=&gt;'required&#124;string&#124;max:72']);</code> | Email format aur password ki length validate karo. |
| [12](../../laravel/routes/web.php#L12) | <code>$account = DB::table('accounts')-&gt;where('email',strtolower($data['email']))-&gt;first();</code> | Lowercase email se ek matching account padho. |
| [13](../../laravel/routes/web.php#L13) | <code>if (!$account &#124;&#124; !Hash::check($data['password'],$account-&gt;password)) {</code> | Account missing hai ya Laravel Hash check fail hua to login roko. |
| [14](../../laravel/routes/web.php#L14) | <code>return back()-&gt;withErrors(['email'=&gt;'Check your login details.']);</code> | Dono failures ko ek hi public message do taaki account existence leak na ho. |
| [15](../../laravel/routes/web.php#L15) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [16](../../laravel/routes/web.php#L16) | <code>$request-&gt;session()-&gt;regenerate();</code> | Login ke baad session ID badalna session fixation se bachata hai. |
| [17](../../laravel/routes/web.php#L17) | <code>$request-&gt;session()-&gt;put('account',$account-&gt;id);</code> | Account ID server session mein rakho, password store karne ki zaroorat nahi. |
| [18](../../laravel/routes/web.php#L18) | <code>return redirect('/portal.html');</code> | Browser ko React desk par bhejo. |
| [19](../../laravel/routes/web.php#L19) | <code>})-&gt;middleware('throttle:6,1,login');</code> | IP per minute chhe attempts. Login prefix enquiry counter alag rakhta hai. |
| [20](../../laravel/routes/web.php#L20) | <code>Route::post('/logout', function (Request $request) {</code> | Logout POST aur CSRF ke through chalta hai. |
| [21](../../laravel/routes/web.php#L21) | <code>$request-&gt;session()-&gt;invalidate();</code> | Session data discard aur ID invalidate karo. |
| [22](../../laravel/routes/web.php#L22) | <code>$request-&gt;session()-&gt;regenerateToken();</code> | Agli request ke liye naya CSRF token banao. |
| [23](../../laravel/routes/web.php#L23) | <code>return redirect('/');</code> | Logout ke baad home par bhejo. |
| [24](../../laravel/routes/web.php#L24) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [25](../../laravel/routes/web.php#L25) | <code>Route::post('/api/enquiry',[Studio::class,'submit'])-&gt;middleware('throttle:5,10,enquiry');</code> | Form ko Studio submit par bhejo. IP per 10 minute paanch attempts ki alag limit hai. |
| [26](../../laravel/routes/web.php#L26) | <code>Route::get('/api/dashboard',[Studio::class,'dashboard']);</code> | Desk ki read request dashboard method ko milti hai. |
| [27](../../laravel/routes/web.php#L27) | <code>Route::post('/api/{operation}',[Studio::class,'change'])-&gt;whereIn('operation',['plan','erase','team']);</code> | Sirf teen URL operations allow hain. Change method har ek ki permissions dekhta hai. |
