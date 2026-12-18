# RKSUNEX se coding seekhein

[Source ki har line](lines/README.md) · [Local setup](SETUP.md) · [Pehli file](../studio/public/config.js)

## 1. Pehle ek practical request trace karein

Local machine par 100 guests, ₹1,500 per plate aur Intimate package select karein. Planning fee ₹75,000 hai. Ek meal ₹1,50,000 ka hua. Total ₹2,25,000 dikhna chahiye. Ye sirf estimate hai. Payment lene ya confirmed booking banane ka operation ismein nahi hai.

1. [config.js](lines/config.js.md) mein har package indexed array hai. Position 0 naam, position 1 price. `packages[0][1]` se first package ki fee milti hai.
2. [HTML](lines/index.html.md) mein tier, guests aur plate controls hain. ID browser selector ka kaam karti hai. FormData ke liye input ka name zaroori hai.
3. [wedding.js](lines/wedding.js.md) mein calculate() range check karke count × plate + fee lagata hai. Use in enquiry se selected service aur count copy hote hain. Existing note ko overwrite nahi kiya jaata.
4. Submit par preventDefault normal navigation rokta hai. FormData entries JS object mein badalti hain. Fetch JSON ko POST /api/enquiry par bhejta hai. Browser ke Network tab mein local dummy details se method, payload aur response status dekhein.
5. PHP edition mein [public/index.php](lines/index.php.md) request capture karta hai. [bootstrap/app.php](lines/app.php.md) routes load karta hai. [routes/web.php](lines/web.php.md) se request [Studio::submit](lines/Studio.php.md) tak jaati hai. Laravel session, rate limit aur CSRF verify karta hai. Server ko amount ya role ki visitor-provided value par bharosa nahi karna chahiye.
6. Validation ke baad UUID banta hai. Query Builder PDO ke through bound values MySQL mein insert karta hai. [Migration](lines/2026_01_01_000001_create_studio.php.md) mein visitors ka optional account link dekhein. Contact JSON mein wedding brief aur plan JSON mein workflow hai. Repeated payments ya ledger ke liye aage transaction tables aur foreign keys chahiye.
7. HTTP 201 mein reference milne par browser form reset karta hai. Guest enquiry owner ko milegi. Client portal mein dekhne ke liye submit karne se pehle same account se sign in karein.
8. Public hosted edition mein steps 5 aur 6 ki jagah [worker.js](lines/worker.js.md) ka fetch → api → submit D1 mein record rakhta hai. [D1 SQL](lines/0000_studio.sql.md) aur PHP migrations alag engines ke liye hain.

## 2. Kaun sa function kisne likha?

| Type | Project mein example | Kaam |
| --- | --- | --- |
| PHP language constructs | echo, print, isset, empty, foreach, require, unset | Language syntax hai. Function list mein inhe dhoondhne ki zaroorat nahi |
| PHP built-ins | preg_match, preg_replace, json_encode, json_decode, file_get_contents, array_replace, filter_var, compact, strlen | PHP runtime mein available operations |
| Laravel framework | Route::post, DB::table, Hash::check, Str::uuid, validate, response, abort_unless, now, csrf_token | Dependencies se milte hain. Framework source vendor mein hai |
| Apne PHP methods | Studio::page, submit, access, dashboard, change | HTML response, create, permissions, read aur edit ke business rules |
| WordPress core | add_action, register_block_type, check_admin_referer, sanitize_text_field, esc_html | Plugin ko WordPress lifecycle, security aur output se jodte hain |
| Apne WordPress helpers | table_name, field, submit, inbox | Prefix, posted input, save aur private list |
| JavaScript built-ins | Array.from, map, filter, reduce, Object.entries, JSON.stringify, Number, Date | Collections, serialization aur conversion |
| Browser APIs | document.querySelector, fetch, FormData, IntersectionObserver, sessionStorage, window.print | DOM, HTTP, storage, viewport aur printing |
| Apne JS helpers | $, all, photo, money, setMotion, entrance, showSlide, accordion, filter, view, calculate | Wedding website ki UI aur logic. $ yahan apna arrow function hai |
| Animation libraries | gsap.from, ScrollTrigger, WebGLRenderer, PerspectiveCamera | GSAP timing aur Three.js scene rendering |
| Apna animation code | petals, resize, frame, enhance | Pankhudi shape, aspect, movement aur interaction |
| React aur React DOM | useState, useEffect, createRoot | State, side effects aur mounting |
| Apne React components | Desk, Login, Team, Report, Wedding | Screen ke alag reusable hisse |
| Apne React helpers | api, refresh, save, update, download, isDue, printRecord | Network, form, report aur presentation |
| Apne hosted server helpers | reply, error, isText, validDate, inRange, present, submit, api | Validation aur scoped data |

**Function definition kaise pehchanein?** `function calculate() { ... }` apni definition hai. `calculate()` use chalata hai. `const money = n => ...` arrow function ka doosra syntax hai. `button.onclick = () => view(i)` mein anonymous callback browser baad mein chalata hai. Callback ko apni iteration ka i closure se yaad rehta hai.

**Visibility ka matlab** PHP mein public method router se call ho sakta hai. Private access() isi class ke andar use hota hai. Static page() ko object banaye bina call karte hain. `$this->access($request)` current instance ka method hai. `->` object member aur `::` class-level call ke liye hai. Laravel facades static syntax ke peeche framework services resolve karte hain.

## 3. Global aur local variables

- [Plugin](lines/wp-rk-enquiries.php.md) lines 13, 18, 55 aur 90 par `global $wpdb` hai. WordPress ka existing database object function ke local scope mein available hota hai. Apna naya connection har request handler mein banana nahi padta.
- PHP `$_GET` query string, `$_POST` HTML form aur `$_SERVER` server metadata ke superglobals hain. Plugin lines 32, 51, 66 aur 93 dekhein. Ye input trusted nahi hai. Validation aur output escaping alag steps hain.
- Laravel mein explicit global keyword use nahi kiya. Request argument se session aur validated fields milti hain. `$data`, `$plan`, `$query` apne method ke local variables hain. DB facade global variable nahi hai.
- Browser ke window, document, location, sessionStorage, scrollY aur innerHeight host globals hain. Wedding.js ES module mein slide, album aur position module ke andar shared state hain. `window.slide` banaya nahi hai.
- React ke props parent se milte hain. useState ki value component instance ke saath rehti hai. Ek Wedding card ka message doosre card ka feedback change nahi karta. Worker ka env platform argument hai. Owner email secret browser ko nahi bhejte.

## 4. React ko neeche se upar padhein

[portal.jsx](lines/portal.jsx.md) mein aakhri line HTML ke portal node par Desk render karti hai. Capital letter se JSX custom component pehchanta hai. Lowercase article asli HTML element hai.

- Desk ke first render par data null hai. useEffect first mount ke baad refresh chalata hai. API se response aane par setData render dobara karwata hai.
- 401 par Login dikhta hai. Owner ke liye Team aur Report bhi render hote hain. Permissions server decide karta hai. DevTools mein button dikhane se API access nahi milta.
- Filtered array shown ko Report aur Wedding dono padhte hain. Har key mein ID aur revision hai. Naya save card ko latest defaultValue ke saath dobara mount karta hai.
- Wedding ka update FormData leta hai. Number conversion zaroori hai kyunki browser input string deta hai. Save ke baad refresh hota hai. Do browsers revision 2 padhein to pehla save version 3 bana dega. Doosra stale save 409 se rukega.
- Planner client-facing schedule badal sakta hai. Private notes client ko nahi milte. Owner expense aur earned revenue sambhalta hai. Planner revoke karne par uska team access hata diya jaata hai. Reassignment se pehle record check karein.

## 5. Report ka hisaab

| Field | Example |
| --- | --- |
| Quote | ₹1,05,000 proposed |
| Confirmed booking | ₹1,00,000 |
| Received | ₹15,000 |
| Refunded | ₹5,000 |
| Outstanding | ₹1,00,000 − ₹15,000 + ₹5,000 = ₹90,000 |
| Recognized revenue | ₹8,000 |
| Expenses | ₹2,000 |
| Profit | ₹8,000 − ₹2,000 = ₹6,000 |

Totals current filter aur latest 500 accessible records tak hain. Period wedding date ke hisaab se hai. Cash ledger ya tax return ke liye payment-wise dates aur invoices ka alag verified record rakhein. CSV mein sensitive contact details include nahi ki gayi hain.

## 6. Core PHP interview practice

| Question | Short answer |
| --- | --- |
| == aur === | == comparison mein PHP type conversion kar sakta hai. === type aur value dono check karta hai. 5 == "5" true hai, 5 === "5" false hai |
| echo aur print | Dono output constructs. echo multiple arguments leta hai aur return value nahi deta. print ek expression leta hai aur 1 return karta hai |
| Indexed aur associative arrays | `$a = ['Royal',350000]` mein index 1 fee hai. `$b = ['fee'=>350000]` mein key fee use karo |
| isset aur empty | Zero par isset true aur empty true. Null ya missing par isset false aur empty true. Valid 0 amount check karte waqt empty se savdhaan |
| for aur foreach | Iteration index control karna ho to for. Har existing package ya database row par chalna ho to foreach |

## 7. Practice aur debugging

1. Config mein fee ₹5,000 badha kar calculate ka result pehle paper par nikalo. Check karo kis jagah hard-coded service names aur capacities bhi update karni hongi.
2. Local test mein consent hatao. Network request jaane se pehle browser kya rokta hai aur server validation kyon chahiye, dono samjho.
3. Ek test client, owner aur planner banao. Client se submit, owner se assign, planner se schedule edit karo. Client ke JSON mein private notes key absent honi chahiye.
4. React mein ek naya filter banao jo sirf pending balance wale records dikhaye. Hint ke liye Report ka Math.max formula padho.
5. DevTools ke Rendering panel mein reduced motion enable karke header, skip aur gallery keyboard se check karo. [motion.js](lines/motion.js.md) ke frame mein scrollY aur delta ke breakpoints lagao.

