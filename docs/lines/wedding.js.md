# wedding.js

Browser mein har action ka event aur uska result.

[Sab files](README.md) · [Source code](../../studio/public/wedding.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/public/wedding.js#L1) | <code>// ES module ka scope private hai. $ aur all hamare helpers hain, jQuery nahi.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/public/wedding.js#L2) | <code>import {studio, services, packages, gallery, questions} from './config.js';</code> | Apni data file ke named exports lo. |
| [3](../../studio/public/wedding.js#L3) | <code>const $ = selector =&gt; document.querySelector(selector);</code> | Apna $ selector se pehla DOM element laata hai. |
| [4](../../studio/public/wedding.js#L4) | <code>const all = selector =&gt; [...document.querySelectorAll(selector)];</code> | Apna all NodeList ko array banata hai taaki map aur forEach use kar sakein. |
| [5](../../studio/public/wedding.js#L5) | <code>const photo = key =&gt; new URL('art/' + key + '.webp', import.meta.url).href;</code> | Photo key se isi module ke paas ki WebP URL banao. |
| [6](../../studio/public/wedding.js#L6) | <code>const money = n =&gt; '₹' + n.toLocaleString('en-IN');</code> | Indian grouping se rupee value dikhao. |
| [7](../../studio/public/wedding.js#L7) | <code>const form = $('#lead');</code> | Form reference ko baar baar query karne se bacho. |
| [8](../../studio/public/wedding.js#L8) | <code>const reduced = matchMedia('(prefers-reduced-motion: reduce)');</code> | Browser se reduced motion preference padho. |
| [9](../../studio/public/wedding.js#L9) | <code>const root = document.documentElement;</code> | Root HTML element ki classes control karenge. |
| [10](../../studio/public/wedding.js#L10) | <code>const still = () =&gt; reduced.matches &#124;&#124; root.classList.contains('still');</code> | OS preference ya manual pause dono se motion rukta hai. |
| [11](../../studio/public/wedding.js#L11) | <code>const safePlay = (element,frames,options) =&gt; {</code> | Apne helper ko element, frames aur timing milti hai. |
| [12](../../studio/public/wedding.js#L12) | <code>if (!still()) element.animate(frames,options);</code> | Motion allowed ho tab native animate call karo. |
| [13](../../studio/public/wedding.js#L13) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [14](../../studio/public/wedding.js#L14) | <code>function setMotion(off) {</code> | Ek function motion controls aur CSS ko sync karta hai. |
| [15](../../studio/public/wedding.js#L15) | <code>root.classList.toggle('still',off);</code> | Root class se saare animations ko ek signal do. |
| [16](../../studio/public/wedding.js#L16) | <code>for (const button of all('#pause,#motion')) {</code> | Header ke paas aur footer ke dono controls par loop karo. |
| [17](../../studio/public/wedding.js#L17) | <code>button.textContent = reduced.matches ? 'Reduced motion' : off ? 'Resume motion' : 'Pause motion';</code> | Button par current state ke mutabik action dikhao. |
| [18](../../studio/public/wedding.js#L18) | <code>button.disabled = reduced.matches;</code> | OS ne motion roka hai to resume disable karo. |
| [19](../../studio/public/wedding.js#L19) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [20](../../studio/public/wedding.js#L20) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [21](../../studio/public/wedding.js#L21) | <code>setMotion(reduced.matches);</code> | First render par device preference apply karo. |
| [22](../../studio/public/wedding.js#L22) | <code>reduced.onchange = () =&gt; setMotion(reduced.matches);</code> | Device setting badalte hi page update karo. |
| [23](../../studio/public/wedding.js#L23) | <code>for (const button of all('#pause,#motion')) button.onclick = () =&gt; setMotion(!still());</code> | Click par current pause state ulto. |
| [24](../../studio/public/wedding.js#L24) | <code>// Har door alag hinge se rotate hota hai. Animation fail ho to bhi links usable hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [25](../../studio/public/wedding.js#L25) | <code>function entrance() {</code> | Apna intro banane wala helper. |
| [26](../../studio/public/wedding.js#L26) | <code>if (still()) return;</code> | Reduced motion mein entrance skip karo. |
| [27](../../studio/public/wedding.js#L27) | <code>const gate = document.createElement('div');</code> | Wrapper abhi memory mein banao. |
| [28](../../studio/public/wedding.js#L28) | <code>gate.className = 'gate';</code> | CSS se perspective aur positioning milegi. |
| [29](../../studio/public/wedding.js#L29) | <code>gate.innerHTML = '&lt;div&gt;&lt;/div&gt;&lt;div&gt;&lt;/div&gt;&lt;img src="' + new URL('art/royal-rk.webp',import.meta.url) + '" alt=""&gt;&lt;button&gt;Skip intro&lt;/button&gt;';</code> | Do darwaze, beech ka logo aur skip control jodo. |
| [30](../../studio/public/wedding.js#L30) | <code>document.body.append(gate);</code> | DOM mein aate hi CSS animation start hota hai. |
| [31](../../studio/public/wedding.js#L31) | <code>const close = () =&gt; {gate.remove();document.querySelector('h1 i').classList.add('revealed');};</code> | Intro hatao aur tagline par clip mask poora kholo. |
| [32](../../studio/public/wedding.js#L32) | <code>gate.querySelector('button').onclick = close;</code> | Skip button ko close se jodo. |
| [33](../../studio/public/wedding.js#L33) | <code>setTimeout(close,2350);</code> | Click na ho to 2350 ms baad intro khud hat jaata hai. |
| [34](../../studio/public/wedding.js#L34) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [35](../../studio/public/wedding.js#L35) | <code>$('#replay').onclick = () =&gt; {</code> | Replay ke liye alag click handler. |
| [36](../../studio/public/wedding.js#L36) | <code>setMotion(reduced.matches);</code> | Device preference ko priority do. |
| [37](../../studio/public/wedding.js#L37) | <code>window.scrollTo({top:0,behavior:'instant'});</code> | Page ke top par turant jao. |
| [38](../../studio/public/wedding.js#L38) | <code>entrance();</code> | Pehle wale helper se gate phir banao. |
| [39](../../studio/public/wedding.js#L39) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [40](../../studio/public/wedding.js#L40) | <code>try {</code> | Storage unavailable ho to page crash na kare. |
| [41](../../studio/public/wedding.js#L41) | <code>if (!location.hash &amp;&amp; !sessionStorage.getItem('opened')) entrance();</code> | Direct section link par gate mat dikhao. Tab mein pehli visit par intro dikhao. |
| [42](../../studio/public/wedding.js#L42) | <code>sessionStorage.setItem('opened','1');</code> | Is tab mein entrance chalne ka flag rakho. |
| [43](../../studio/public/wedding.js#L43) | <code>} catch { /* Private mode mein page phir bhi chalega. */ }</code> | Storage error aane par baaki features chalne do. |
| [44](../../studio/public/wedding.js#L44) | <code>for (let i=0; i&lt;14; i++) {</code> | Fallback ke liye 14 decorative petals banao. |
| [45](../../studio/public/wedding.js#L45) | <code>const petal = document.createElement('span');</code> | Ek inline element banao. |
| [46](../../studio/public/wedding.js#L46) | <code>petal.className = 'petal';</code> | CSS shape aur falling animation jodo. |
| [47](../../studio/public/wedding.js#L47) | <code>petal.style.cssText = 'left:'+Math.random()*93+'%;animation-duration:'+(9+Math.random()*9)+'s;animation-delay:-'+Math.random()*17+'s;scale:'+(0.3+Math.random()*.7);</code> | Math.random se size, position, delay aur duration mein variety aati hai. |
| [48](../../studio/public/wedding.js#L48) | <code>$('.petals').append(petal);</code> | Decorative layer mein petal lagao. |
| [49](../../studio/public/wedding.js#L49) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [50](../../studio/public/wedding.js#L50) | <code>// Timer sirf visible hero par slide badalta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [51](../../studio/public/wedding.js#L51) | <code>let slide = 0;</code> | Current hero photo ka module-scoped index. |
| [52](../../studio/public/wedding.js#L52) | <code>function showSlide(index) {</code> | Slide badalne ka reusable handler. |
| [53](../../studio/public/wedding.js#L53) | <code>slide = index;</code> | Selected index yaad rakho. |
| [54](../../studio/public/wedding.js#L54) | <code>all('.slides img').forEach((image,i) =&gt; image.classList.toggle('current',i===index));</code> | Sirf matching image par current class lagao. |
| [55](../../studio/public/wedding.js#L55) | <code>all('#dots button').forEach((dot,i) =&gt; dot.setAttribute('aria-pressed',i===index));</code> | Assistive technology ko pressed button batao. |
| [56](../../studio/public/wedding.js#L56) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [57](../../studio/public/wedding.js#L57) | <code>gallery.slice(0,3).forEach(([key,name],i) =&gt; {</code> | Pehli teen gallery rows ke key aur title nikalo. |
| [58](../../studio/public/wedding.js#L58) | <code>if (i) {</code> | Zero wali image HTML mein hai, uski duplicate mat banao. |
| [59](../../studio/public/wedding.js#L59) | <code>const img = new Image();</code> | Browser Image object banao. |
| [60](../../studio/public/wedding.js#L60) | <code>img.src = photo(key);</code> | Apne photo helper se URL do. |
| [61](../../studio/public/wedding.js#L61) | <code>img.alt = name;</code> | Meaningful alternate text do. |
| [62](../../studio/public/wedding.js#L62) | <code>$('.slides').append(img);</code> | Nayi image ko slider mein rakho. |
| [63](../../studio/public/wedding.js#L63) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [64](../../studio/public/wedding.js#L64) | <code>const dot = document.createElement('button');</code> | Har slide ka ek selection button banao. |
| [65](../../studio/public/wedding.js#L65) | <code>dot.setAttribute('aria-label',name);</code> | Screen reader ke liye slide naam set karo. |
| [66](../../studio/public/wedding.js#L66) | <code>dot.onclick = () =&gt; showSlide(i);</code> | Closure mein isi iteration ka index milega. |
| [67](../../studio/public/wedding.js#L67) | <code>$('#dots').append(dot);</code> | Control strip mein button dikhao. |
| [68](../../studio/public/wedding.js#L68) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [69](../../studio/public/wedding.js#L69) | <code>showSlide(0);</code> | Pehli image aur button sync karo. |
| [70](../../studio/public/wedding.js#L70) | <code>setInterval(() =&gt; {</code> | Regular timer register karo. |
| [71](../../studio/public/wedding.js#L71) | <code>if (!still() &amp;&amp; !document.hidden &amp;&amp; scrollY &lt; innerHeight/2) showSlide((slide+1)%3);</code> | Visible tab aur hero ke paas hi next photo chunna hai. Modulo 3 se loop banta hai. |
| [72](../../studio/public/wedding.js#L72) | <code>},9500);</code> | Interval 9500 milliseconds hai. |
| [73](../../studio/public/wedding.js#L73) | <code>function toggleMenu(open) {</code> | Mobile menu ki state ek jagah set karo. |
| [74](../../studio/public/wedding.js#L74) | <code>$('#menu').classList.toggle('open',open);</code> | Open class se CSS menu dikhata hai. |
| [75](../../studio/public/wedding.js#L75) | <code>$('#burger').setAttribute('aria-expanded',open);</code> | Accessible expanded state update karo. |
| [76](../../studio/public/wedding.js#L76) | <code>$('#burger').textContent = open ? 'Close' : 'Menu';</code> | Button label action ke saath badlo. |
| [77](../../studio/public/wedding.js#L77) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [78](../../studio/public/wedding.js#L78) | <code>$('#burger').onclick = () =&gt; toggleMenu(!$('#menu').classList.contains('open'));</code> | Click par open aur close toggle karo. |
| [79](../../studio/public/wedding.js#L79) | <code>$('#menu').onclick = () =&gt; toggleMenu(false);</code> | Link choose hote hi overlay hatao. |
| [80](../../studio/public/wedding.js#L80) | <code>document.addEventListener('keydown',event =&gt; {</code> | Page keyboard events suno. |
| [81](../../studio/public/wedding.js#L81) | <code>if (event.key==='Escape') toggleMenu(false);</code> | Escape se menu band karo. |
| [82](../../studio/public/wedding.js#L82) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [83](../../studio/public/wedding.js#L83) | <code>// Sirf trusted config se markup banta hai. Visitor ka data textContent se dikhta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [84](../../studio/public/wedding.js#L84) | <code>function accordion(container,rows) {</code> | Services aur FAQ ek hi component logic use karte hain. |
| [85](../../studio/public/wedding.js#L85) | <code>rows.forEach(([title,key,copy],i) =&gt; {</code> | Service mein teen aur FAQ mein do values hain. Index bhi milta hai. |
| [86](../../studio/public/wedding.js#L86) | <code>const box = document.createElement('details');</code> | Native details keyboard se bhi khul sakta hai. |
| [87](../../studio/public/wedding.js#L87) | <code>box.name = container.id;</code> | Ek container ke panels ko same group mein rakho. |
| [88](../../studio/public/wedding.js#L88) | <code>box.innerHTML = '&lt;summary&gt;'+title+'&lt;/summary&gt;&lt;p&gt;'+(copy &#124;&#124; key)+'&lt;/p&gt;';</code> | Trusted local text se summary aur details likho. User input yahan mat daalo. |
| [89](../../studio/public/wedding.js#L89) | <code>if (copy) {</code> | Teesri value ho to service ke image logic ko chalao. |
| [90](../../studio/public/wedding.js#L90) | <code>box.open = i===0;</code> | First service default mein open rakho. |
| [91](../../studio/public/wedding.js#L91) | <code>box.ontoggle = () =&gt; {</code> | Panel toggle hone par image update karenge. |
| [92](../../studio/public/wedding.js#L92) | <code>if (!box.open) return;</code> | Band hone par image ko mat badlo. |
| [93](../../studio/public/wedding.js#L93) | <code>$('#serviceImage').src = photo(key);</code> | Selected service ki image dikhao. |
| [94](../../studio/public/wedding.js#L94) | <code>safePlay($('#serviceImage'),[{opacity:.35,transform:'scale(1.08)'},{opacity:1,transform:'none'}],750);</code> | Photo ko halki zoom se normal opacity par lao. |
| [95](../../studio/public/wedding.js#L95) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [96](../../studio/public/wedding.js#L96) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [97](../../studio/public/wedding.js#L97) | <code>container.append(box);</code> | Complete panel ko list mein jodo. |
| [98](../../studio/public/wedding.js#L98) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [99](../../studio/public/wedding.js#L99) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [100](../../studio/public/wedding.js#L100) | <code>accordion($('#serviceList'),services);</code> | Service data render karo. |
| [101](../../studio/public/wedding.js#L101) | <code>accordion($('#answers'),questions);</code> | FAQ ke saath wahi function dobara chalao. |
| [102](../../studio/public/wedding.js#L102) | <code>const viewer = $('#viewer');</code> | Native modal ka reference lo. |
| [103](../../studio/public/wedding.js#L103) | <code>let album = gallery;</code> | Starting album mein saari photos hain. |
| [104](../../studio/public/wedding.js#L104) | <code>let position = 0;</code> | Modal mein selected photo index yahan rahega. |
| [105](../../studio/public/wedding.js#L105) | <code>function view(i) {</code> | Apna viewer function index leta hai. |
| [106](../../studio/public/wedding.js#L106) | <code>position = (i + album.length) % album.length;</code> | Last se first aur first se last wrap karo. |
| [107](../../studio/public/wedding.js#L107) | <code>const [key,title] = album[position];</code> | Selected row se file key aur caption lo. |
| [108](../../studio/public/wedding.js#L108) | <code>$('#viewer img').src = photo(key);</code> | Large photo ka path badlo. |
| [109](../../studio/public/wedding.js#L109) | <code>$('#viewer img').alt = title;</code> | Screen reader ko nayi photo ka naam do. |
| [110](../../studio/public/wedding.js#L110) | <code>$('#viewer span').textContent = title;</code> | Plain text caption inject karo. |
| [111](../../studio/public/wedding.js#L111) | <code>if (!viewer.open) viewer.showModal();</code> | Pehli baar modal kholo, next par wahi modal reuse karo. |
| [112](../../studio/public/wedding.js#L112) | <code>safePlay($('#viewer img'),[{opacity:.3},{opacity:1}],420);</code> | Badli photo ko fade in karo. |
| [113](../../studio/public/wedding.js#L113) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [114](../../studio/public/wedding.js#L114) | <code>function filter(category) {</code> | Apna category filter. |
| [115](../../studio/public/wedding.js#L115) | <code>album = gallery.filter(row =&gt; category==='All' &#124;&#124; row[2]===category);</code> | All par sab rows lo, warna category ko third value se match karo. |
| [116](../../studio/public/wedding.js#L116) | <code>all('#filters button').forEach(button =&gt; button.setAttribute('aria-pressed',category===button.textContent));</code> | Current tab ki pressed state update karo. |
| [117](../../studio/public/wedding.js#L117) | <code>$('.mosaic').replaceChildren();</code> | Pichhle tiles hatao. |
| [118](../../studio/public/wedding.js#L118) | <code>album.forEach(([key,title],i) =&gt; {</code> | Filtered album se naye clickable tiles banao. |
| [119](../../studio/public/wedding.js#L119) | <code>const tile = document.createElement('button');</code> | Keyboard accessible button banao. |
| [120](../../studio/public/wedding.js#L120) | <code>tile.className = 'reveal';</code> | Reveal styling do. |
| [121](../../studio/public/wedding.js#L121) | <code>tile.innerHTML = '&lt;img loading="lazy" src="'+photo(key)+'" alt=""&gt;&lt;span&gt;'+title+'&lt;/span&gt;';</code> | Image zaroorat par load hogi. Caption accessible naam deta hai. |
| [122](../../studio/public/wedding.js#L122) | <code>tile.onclick = () =&gt; view(i);</code> | Click ko filtered index ke viewer se jodo. |
| [123](../../studio/public/wedding.js#L123) | <code>$('.mosaic').append(tile);</code> | Grid mein tile lagao. |
| [124](../../studio/public/wedding.js#L124) | <code>safePlay(tile,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:440,delay:i*55,fill:'backwards'});</code> | Index ke saath delay badha kar stagger banao. |
| [125](../../studio/public/wedding.js#L125) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [126](../../studio/public/wedding.js#L126) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [127](../../studio/public/wedding.js#L127) | <code>for (const category of ['All',...new Set(gallery.map(row=&gt;row[2]))]) {</code> | Set se duplicate categories hata kar All pehle rakho. |
| [128](../../studio/public/wedding.js#L128) | <code>const button = document.createElement('button');</code> | Category button banao. |
| [129](../../studio/public/wedding.js#L129) | <code>button.textContent = category;</code> | Category ka label plain text rakho. |
| [130](../../studio/public/wedding.js#L130) | <code>button.onclick = () =&gt; filter(category);</code> | Closure selected category pass karega. |
| [131](../../studio/public/wedding.js#L131) | <code>$('#filters').append(button);</code> | Tab list mein append karo. |
| [132](../../studio/public/wedding.js#L132) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [133](../../studio/public/wedding.js#L133) | <code>filter('All');</code> | First render mein sab photos dikhao. |
| [134](../../studio/public/wedding.js#L134) | <code>$('#next').onclick = () =&gt; view(position+1);</code> | Agla photo dikhao. |
| [135](../../studio/public/wedding.js#L135) | <code>$('#prev').onclick = () =&gt; view(position-1);</code> | Pichhla photo dikhao. |
| [136](../../studio/public/wedding.js#L136) | <code>viewer.onkeydown = event =&gt; {</code> | Keyboard control sirf viewer mein suno. |
| [137](../../studio/public/wedding.js#L137) | <code>if (event.key==='ArrowRight') view(position+1);</code> | Right arrow se aage jao. |
| [138](../../studio/public/wedding.js#L138) | <code>if (event.key==='ArrowLeft') view(position-1);</code> | Left arrow se peeche jao. |
| [139](../../studio/public/wedding.js#L139) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [140](../../studio/public/wedding.js#L140) | <code>$('#privacy').onclick = () =&gt; $('#notice').showModal();</code> | Privacy notice native modal mein kholo. |
| [141](../../studio/public/wedding.js#L141) | <code>for (const button of all('.close')) button.onclick = () =&gt; button.closest('dialog').close();</code> | Har close button apna nearest dialog hi band karta hai. |
| [142](../../studio/public/wedding.js#L142) | <code>// Calculator sirf planning fee aur ek meal estimate jodta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [143](../../studio/public/wedding.js#L143) | <code>const tier = $('#tier');</code> | Estimator ka package dropdown lo. |
| [144](../../studio/public/wedding.js#L144) | <code>const fields = form.elements;</code> | Form ke named fields ko alag reference do. |
| [145](../../studio/public/wedding.js#L145) | <code>packages.forEach(([name,price,tag,...perks],i) =&gt; {</code> | Package tuple se naam, price, tagline aur bache hue perks lo. |
| [146](../../studio/public/wedding.js#L146) | <code>tier.add(new Option(name,name));</code> | Calculator mein option lagao. |
| [147](../../studio/public/wedding.js#L147) | <code>fields.tier.add(new Option(name,name));</code> | Enquiry mein doosra option element lagao. |
| [148](../../studio/public/wedding.js#L148) | <code>const card = document.createElement('article');</code> | Har package ka article banao. |
| [149](../../studio/public/wedding.js#L149) | <code>card.innerHTML = '&lt;h3&gt;'+name+'&lt;/h3&gt;&lt;span class="price"&gt;'+(price?'From '+money(price):'By quote')+'&lt;/span&gt;&lt;p&gt;'+tag+'&lt;/p&gt;&lt;ul&gt;'+perks.map(perk=&gt;'&lt;li&gt;'+perk+'&lt;/li&gt;').join('')+'&lt;/ul&gt;&lt;button class="outline"&gt;Enquire&lt;/button&gt;';</code> | Trusted config ki fee, list aur action dikhao. Zero price par custom quote chahiye. |
| [150](../../studio/public/wedding.js#L150) | <code>card.querySelector('button').onclick = () =&gt; {</code> | Card action se selection aur contact dono sambhalo. |
| [151](../../studio/public/wedding.js#L151) | <code>tier.selectedIndex = fields.tier.selectedIndex = i;</code> | Dono dropdown ka same package index karo. |
| [152](../../studio/public/wedding.js#L152) | <code>calculate();</code> | Estimate dobara nikalo. |
| [153](../../studio/public/wedding.js#L153) | <code>location.hash = 'contact';</code> | Contact section par jao. |
| [154](../../studio/public/wedding.js#L154) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [155](../../studio/public/wedding.js#L155) | <code>$('.cards').append(card);</code> | Card ko grid mein jodo. |
| [156](../../studio/public/wedding.js#L156) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [157](../../studio/public/wedding.js#L157) | <code>function calculate() {</code> | Apna live estimate function. |
| [158](../../studio/public/wedding.js#L158) | <code>const count = $('#guests').valueAsNumber;</code> | Numeric guest count lo. |
| [159](../../studio/public/wedding.js#L159) | <code>const plate = $('#plate').valueAsNumber;</code> | Ek plate ka amount lo. |
| [160](../../studio/public/wedding.js#L160) | <code>const fee = packages[tier.selectedIndex][1];</code> | Selected package tuple ki doosri value fee hai. |
| [161](../../studio/public/wedding.js#L161) | <code>const valid = [$('#plate'),$('#guests')].every(input =&gt; input.value &amp;&amp; input.checkValidity());</code> | Dono inputs ko required bounds se check karo. |
| [162](../../studio/public/wedding.js#L162) | <code>const limit = [100,300,500,5000][tier.selectedIndex];</code> | Package ke index ke hisaab se guest capacity lo. |
| [163](../../studio/public/wedding.js#L163) | <code>$('#sum').textContent = !valid ? 'Enter valid guest and plate amounts.' : count&gt;limit ? 'Choose a larger service or Bespoke.' : money(count*plate+fee)+(fee?' estimated':' + custom planning fee');</code> | Error, capacity suggestion ya guests × plate + fee dikhao. Bespoke ka planning charge pending hai. |
| [164](../../studio/public/wedding.js#L164) | <code>$('#useEstimate').hidden = !valid &#124;&#124; count&gt;limit;</code> | Invalid estimate ko form mein copy karne se roko. |
| [165](../../studio/public/wedding.js#L165) | <code>safePlay($('#sum'),[{opacity:.4},{opacity:1}],300);</code> | Changed amount ko softly reveal karo. |
| [166](../../studio/public/wedding.js#L166) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [167](../../studio/public/wedding.js#L167) | <code>for (const input of all('.estimate input,.estimate select')) input.oninput = calculate;</code> | Amount ya package change hote hi total refresh karo. |
| [168](../../studio/public/wedding.js#L168) | <code>calculate();</code> | Page opening par default estimate nikalo. |
| [169](../../studio/public/wedding.js#L169) | <code>$('#useEstimate').onclick = () =&gt; {</code> | Estimate details form mein copy karne ka action. |
| [170](../../studio/public/wedding.js#L170) | <code>fields.tier.value = tier.value;</code> | Selected tier carry karo. |
| [171](../../studio/public/wedding.js#L171) | <code>fields.guests.value = $('#guests').value;</code> | Guest count carry karo. |
| [172](../../studio/public/wedding.js#L172) | <code>if (!fields.note.value) fields.note.value = 'Meal budget per person ₹'+$('#plate').value;</code> | Visitor ki existing note bachao. Blank ho to meal budget likho. |
| [173](../../studio/public/wedding.js#L173) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [174](../../studio/public/wedding.js#L174) | <code>$('.estimate').addEventListener('change',calculate);</code> | Committed change par calculation refresh karo. |
| [175](../../studio/public/wedding.js#L175) | <code>for (const link of all('.mail')) {</code> | Sab email anchors mein same contact use karo. |
| [176](../../studio/public/wedding.js#L176) | <code>link.textContent = studio.email;</code> | Email readable banao. |
| [177](../../studio/public/wedding.js#L177) | <code>link.href = 'mailto:'+studio.email;</code> | Mail client ka draft link set karo. |
| [178](../../studio/public/wedding.js#L178) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [179](../../studio/public/wedding.js#L179) | <code>$('#city').textContent = studio.city;</code> | City ko config se dikhao. |
| [180](../../studio/public/wedding.js#L180) | <code>if (studio.whatsapp) {</code> | Verified number configured hai tabhi WhatsApp action banao. |
| [181](../../studio/public/wedding.js#L181) | <code>const link = document.createElement('a');</code> | Anchor create karo. |
| [182](../../studio/public/wedding.js#L182) | <code>link.href = 'https://wa.me/'+studio.whatsapp;</code> | Country code wale number ka click-to-chat URL banao. |
| [183](../../studio/public/wedding.js#L183) | <code>link.textContent = 'Chat on WhatsApp';</code> | Button ka meaning batao. |
| [184](../../studio/public/wedding.js#L184) | <code>$('#city').after(link);</code> | City ke baad link lagao. |
| [185](../../studio/public/wedding.js#L185) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [186](../../studio/public/wedding.js#L186) | <code>fields.date.min = new Date(Date.now()+19800000).toISOString().slice(0,10);</code> | IST ki aaj ki date se purani dates input mein rok do. |
| [187](../../studio/public/wedding.js#L187) | <code>form.onsubmit = async event =&gt; {</code> | Apna async enquiry handler. |
| [188](../../studio/public/wedding.js#L188) | <code>event.preventDefault();</code> | Browser ke normal page reload ko roko. |
| [189](../../studio/public/wedding.js#L189) | <code>const result = $('#result');</code> | Status area pakdo. |
| [190](../../studio/public/wedding.js#L190) | <code>const submit = form.querySelector('.gold');</code> | Form ka gold submit button pakdo. |
| [191](../../studio/public/wedding.js#L191) | <code>if (submit.disabled) return;</code> | Pending request mein duplicate click ignore karo. |
| [192](../../studio/public/wedding.js#L192) | <code>submit.disabled = true;</code> | Submission complete hone tak button lock karo. |
| [193](../../studio/public/wedding.js#L193) | <code>result.textContent = 'Saving your request…';</code> | Visitor ko progress batao. |
| [194](../../studio/public/wedding.js#L194) | <code>try {</code> | Network aur parsing errors handle karne ka block. |
| [195](../../studio/public/wedding.js#L195) | <code>const data = Object.fromEntries(new FormData(form));</code> | FormData ke named fields se plain object banao. |
| [196](../../studio/public/wedding.js#L196) | <code>const csrf = document.querySelector('meta[name=csrf-token]')?.content;</code> | Laravel token ho to padho. |
| [197](../../studio/public/wedding.js#L197) | <code>if (csrf) data._token = csrf;</code> | Laravel middleware ke liye body mein token jodo. |
| [198](../../studio/public/wedding.js#L198) | <code>const response = await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});</code> | JSON POST karo aur JSON response maango. Dono backends ka URL same hai. |
| [199](../../studio/public/wedding.js#L199) | <code>const body = await response.json();</code> | Response body ko object mein parse karo. |
| [200](../../studio/public/wedding.js#L200) | <code>if (!response.ok &#124;&#124; !body.id) throw Error(body.error &#124;&#124; body.message &#124;&#124; 'Please try again.');</code> | HTTP failure ya missing ID ko success mat samjho. |
| [201](../../studio/public/wedding.js#L201) | <code>form.reset();</code> | Confirmed insert ke baad hi form clear karo. |
| [202](../../studio/public/wedding.js#L202) | <code>result.textContent = 'Enquiry saved. Your reference is '+body.id+'. We will contact you by phone. This is not a confirmed booking.';</code> | Reference textContent se dikhao. Enquiry ko booking confirm mat samjho. |
| [203](../../studio/public/wedding.js#L203) | <code>safePlay(result,[{opacity:0},{opacity:1}],600);</code> | Feedback ko softly highlight karo. |
| [204](../../studio/public/wedding.js#L204) | <code>} catch (err) {</code> | Network, JSON ya API error yahan milta hai. |
| [205](../../studio/public/wedding.js#L205) | <code>result.textContent = 'Unable to confirm receipt. '+(err instanceof SyntaxError?'':err.message)+' You can also email '+studio.email;</code> | Safe error aur alternate contact email batao. |
| [206](../../studio/public/wedding.js#L206) | <code>} finally {</code> | Result jo bhi ho cleanup karo. |
| [207](../../studio/public/wedding.js#L207) | <code>submit.disabled = false;</code> | Button dobara usable banao. |
| [208](../../studio/public/wedding.js#L208) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [209](../../studio/public/wedding.js#L209) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [210](../../studio/public/wedding.js#L210) | <code>// Scroll observer ek baar reveal karta hai. JS ya motion band ho to content visible rahega.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [211](../../studio/public/wedding.js#L211) | <code>if ('IntersectionObserver' in window) {</code> | Observer available hai tabhi reveal classes lagao. |
| [212](../../studio/public/wedding.js#L212) | <code>const observer = new IntersectionObserver(entries =&gt; {</code> | Browser se viewport change callbacks maango. |
| [213](../../studio/public/wedding.js#L213) | <code>for (const entry of entries) if (entry.isIntersecting) {</code> | Jo elements view mein aaye sirf un par kaam karo. |
| [214](../../studio/public/wedding.js#L214) | <code>entry.target.classList.add('in');</code> | In class se opacity aur position final hoti hai. |
| [215](../../studio/public/wedding.js#L215) | <code>observer.unobserve(entry.target);</code> | Ek hi element ko baar baar animate hone se bachao. |
| [216](../../studio/public/wedding.js#L216) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [217](../../studio/public/wedding.js#L217) | <code>},{threshold:.06});</code> | Lagbhag chhe percent visible hone par trigger karo. |
| [218](../../studio/public/wedding.js#L218) | <code>all('.reveal,.cards,.mosaic button').forEach(node =&gt; {</code> | Reveal targets khojo. |
| [219](../../studio/public/wedding.js#L219) | <code>node.classList.add('watch');</code> | CSS ka initial state lagao. |
| [220](../../studio/public/wedding.js#L220) | <code>observer.observe(node);</code> | Element ko observer ke hawale karo. |
| [221](../../studio/public/wedding.js#L221) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [222](../../studio/public/wedding.js#L222) | <code>const nav = new IntersectionObserver(entries =&gt; {</code> | Navigation highlight ka alag observer. |
| [223](../../studio/public/wedding.js#L223) | <code>for (const e of entries) if (e.isIntersecting) {</code> | Active viewport section lo. |
| [224](../../studio/public/wedding.js#L224) | <code>all('#menu a').forEach(a=&gt;a.classList.toggle('active',a.hash==='#'+e.target.id));</code> | Hash matching link ko highlight karo. |
| [225](../../studio/public/wedding.js#L225) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [226](../../studio/public/wedding.js#L226) | <code>},{rootMargin:'-20% 0px -52% 0px'});</code> | Central band se active section choose karo. |
| [227](../../studio/public/wedding.js#L227) | <code>all('main section[id]').forEach(section =&gt; nav.observe(section));</code> | ID wale main sections track karo. |
| [228](../../studio/public/wedding.js#L228) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [229](../../studio/public/wedding.js#L229) | <code>$('#terms').onclick = () =&gt; $('#conditions').showModal();</code> | Terms ka modal footer button se kholo. |
