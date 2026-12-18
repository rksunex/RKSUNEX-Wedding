# index.html

Customer page ke semantic sections, inputs aur JS connection points.

[Sab files](README.md) · [Source code](../../studio/public/index.html)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/public/index.html#L1) | <code>&lt;!doctype html&gt;</code> | Browser HTML standards mode use karega. |
| [2](../../studio/public/index.html#L2) | <code>&lt;html lang="en-IN"&gt;</code> | English India locale declare karo. |
| [3](../../studio/public/index.html#L3) | <code>&lt;head&gt;</code> | Title aur resource instructions ka section. |
| [4](../../studio/public/index.html#L4) | <code>&lt;meta charset="utf-8"&gt;</code> | Unicode characters aur rupee symbol sahi dikhenge. |
| [5](../../studio/public/index.html#L5) | <code>&lt;meta name="viewport" content="width=device-width,initial-scale=1"&gt;</code> | Device width par mobile layout render karo. |
| [6](../../studio/public/index.html#L6) | <code>&lt;title&gt;RKSUNEX Wedding · Wedding planners in Indore&lt;/title&gt;</code> | Search aur browser tab mein business aur city dikhte hain. |
| [7](../../studio/public/index.html#L7) | <code>&lt;meta name="description" content="Explore wedding styling, venue planning, hospitality and destination wedding packages with RKSUNEX Wedding in Indore. Request a personal quote."&gt;</code> | Page ka short search description. |
| [8](../../studio/public/index.html#L8) | <code>&lt;meta name="theme-color" content="#3B0716"&gt;</code> | Supported mobile browsers ko burgundy theme colour. |
| [9](../../studio/public/index.html#L9) | <code>&lt;link rel="icon" href="art/royal-rk.webp"&gt;</code> | Naya royal mark favicon banta hai. |
| [10](../../studio/public/index.html#L10) | <code>&lt;link rel="preload" href="art/vows.webp" as="image"&gt;</code> | Hero photo ko early fetch karao. |
| [11](../../studio/public/index.html#L11) | <code>&lt;link rel="stylesheet" href="royal.css"&gt;</code> | Common design system load karo. |
| [12](../../studio/public/index.html#L12) | <code>&lt;script type="module" src="wedding.js"&gt;&lt;/script&gt;</code> | Enquiry, gallery aur calculator events load karo. |
| [13](../../studio/public/index.html#L13) | <code>&lt;script type="module" src="motion.js"&gt;&lt;/script&gt;</code> | 3D aur scroll effects ka bundle load karo. |
| [14](../../studio/public/index.html#L14) | <code>&lt;/head&gt;</code> | Page metadata yahan tak hai. |
| [15](../../studio/public/index.html#L15) | <code>&lt;body&gt;</code> | Visible page ki shuruaat. |
| [16](../../studio/public/index.html#L16) | <code>&lt;a class="skip" href="#contact"&gt;Skip to enquiry&lt;/a&gt;</code> | Keyboard se seedha enquiry par jaane ka shortcut. |
| [17](../../studio/public/index.html#L17) | <code>&lt;header&gt;</code> | Sticky navigation ka start. |
| [18](../../studio/public/index.html#L18) | <code>&lt;a class="brand" href="#home" aria-label="RKSUNEX Wedding home"&gt;&lt;img src="art/royal-rk.webp" alt=""&gt;&lt;span&gt;RKSUNEX&lt;i&gt;Wedding&lt;/i&gt;&lt;/span&gt;&lt;/a&gt;</code> | Logo aur brand se home par wapas jao. |
| [19](../../studio/public/index.html#L19) | <code>&lt;nav id="menu" aria-label="Primary"&gt;</code> | Accessible primary navigation define karo. |
| [20](../../studio/public/index.html#L20) | <code>&lt;a href="#home"&gt;Home&lt;/a&gt;&lt;a href="#story"&gt;About&lt;/a&gt;&lt;a href="#services"&gt;Services&lt;/a&gt;&lt;a href="#gallery"&gt;Gallery&lt;/a&gt;&lt;a href="#packages"&gt;Packages&lt;/a&gt;&lt;a href="#contact"&gt;Contact&lt;/a&gt;</code> | Har hash link ko matching section ID tak le jao. |
| [21](../../studio/public/index.html#L21) | <code>&lt;/nav&gt;</code> | Main links yahin poore. |
| [22](../../studio/public/index.html#L22) | <code>&lt;div class="actions"&gt;&lt;a class="outline" href="portal.html"&gt;Client login&lt;/a&gt;&lt;button id="burger" aria-expanded="false" aria-controls="menu"&gt;Menu&lt;/button&gt;&lt;/div&gt;</code> | Login link aur collapsed menu state ka accessible button. |
| [23](../../studio/public/index.html#L23) | <code>&lt;/header&gt;</code> | Header band karo. |
| [24](../../studio/public/index.html#L24) | <code>&lt;main&gt;</code> | Main content ka landmark. |
| [25](../../studio/public/index.html#L25) | <code>&lt;section id="home" aria-label="Wedding inspiration"&gt;</code> | Hero section anchor aur label. |
| [26](../../studio/public/index.html#L26) | <code>&lt;div class="slides"&gt;&lt;img class="current" src="art/vows.webp" alt="Indian bride and groom framed by flowers at sunset"&gt;&lt;/div&gt;</code> | First image bina JavaScript bhi load hoti hai. |
| [27](../../studio/public/index.html#L27) | <code>&lt;div class="petals" aria-hidden="true"&gt;&lt;/div&gt;</code> | Decorative petals screen readers se chhupao. |
| [28](../../studio/public/index.html#L28) | <code>&lt;div class="heroCopy"&gt;</code> | Text ko images se alag layer do. |
| [29](../../studio/public/index.html#L29) | <code>&lt;div class="eyebrow"&gt;Wedding planners &amp;nbsp; · &amp;nbsp; Indore&lt;/div&gt;</code> | Planner aur city identify karo. |
| [30](../../studio/public/index.html#L30) | <code>&lt;h1&gt;Turn Possibility&lt;br&gt;&lt;i&gt;Into Celebration&lt;/i&gt;&lt;/h1&gt;</code> | Main heading ka italic hissa GSAP reveal karta hai. |
| [31](../../studio/public/index.html#L31) | <code>&lt;div class="actions"&gt;&lt;a class="gold" href="#contact"&gt;Plan Your Wedding&lt;/a&gt;&lt;a href="#gallery" class="outline"&gt;Explore Our Work&lt;/a&gt;&lt;/div&gt;</code> | Ek action enquiry aur doosra gallery tak le jaata hai. |
| [32](../../studio/public/index.html#L32) | <code>&lt;/div&gt;</code> | Is layout ka div yahin band hota hai. |
| [33](../../studio/public/index.html#L33) | <code>&lt;div class="controls"&gt;</code> | Wallpaper controls ka wrapper. |
| [34](../../studio/public/index.html#L34) | <code>&lt;div id="dots" role="group" aria-label="Choose image"&gt;&lt;/div&gt;</code> | Generated slide buttons ka labelled container. |
| [35](../../studio/public/index.html#L35) | <code>&lt;a class="scroll" href="#story"&gt;Scroll to explore&lt;/a&gt;</code> | About section tak scroll link. |
| [36](../../studio/public/index.html#L36) | <code>&lt;button id="pause"&gt;Pause motion&lt;/button&gt;</code> | Visitor motion rok sakta hai. |
| [37](../../studio/public/index.html#L37) | <code>&lt;/div&gt;</code> | Is layout ka div yahin band hota hai. |
| [38](../../studio/public/index.html#L38) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [39](../../studio/public/index.html#L39) | <code>&lt;section id="story" class="split space"&gt;</code> | About section ki side-by-side grid. |
| [40](../../studio/public/index.html#L40) | <code>&lt;figure class="arch reveal"&gt;&lt;img loading="lazy" src="art/haldi.webp" alt="A joyful haldi showered with marigold petals"&gt;&lt;/figure&gt;</code> | Lower page photo lazy load karo aur arch border lagao. |
| [41](../../studio/public/index.html#L41) | <code>&lt;div class="reveal"&gt;</code> | Content group ko reveal target banao. |
| [42](../../studio/public/index.html#L42) | <code>&lt;small&gt;Our studio · Indore&lt;/small&gt;&lt;h2&gt;A celebration that&lt;br&gt;&lt;i&gt;feels like home.&lt;/i&gt;&lt;/h2&gt;</code> | Studio ki introduction heading. |
| [43](../../studio/public/index.html#L43) | <code>&lt;p&gt;It might be the song your parents danced to, a grandmother’s recipe, or the moment both families gather under the mandap.&lt;/p&gt;</code> | Family traditions ka example. |
| [44](../../studio/public/index.html#L44) | <code>&lt;p&gt;At RKSUNEX Wedding, we start with the traditions you want to carry forward. We plan the venue, the people and the timing around those moments, with a budget you agree on first.&lt;/p&gt;</code> | Planning approach samjhao. |
| [45](../../studio/public/index.html#L45) | <code>&lt;p&gt;Choose a single ritual or a full wedding weekend. You get a named coordinator, an itemised proposal and a timeline your family can share.&lt;/p&gt;</code> | Service choose karne ke practical benefits batao. |
| [46](../../studio/public/index.html#L46) | <code>&lt;a class="textlink" href="#packages"&gt;Explore planning fees&lt;/a&gt;</code> | Pricing ka direct anchor. |
| [47](../../studio/public/index.html#L47) | <code>&lt;/div&gt;</code> | Is layout ka div yahin band hota hai. |
| [48](../../studio/public/index.html#L48) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [49](../../studio/public/index.html#L49) | <code>&lt;section id="services" class="space"&gt;</code> | Services block. |
| [50](../../studio/public/index.html#L50) | <code>&lt;div class="reveal"&gt;&lt;small&gt;From the first meeting to the vidaai&lt;/small&gt;&lt;h2&gt;Wedding &lt;i&gt;services&lt;/i&gt;&lt;/h2&gt;&lt;/div&gt;</code> | Services ki introductory heading. |
| [51](../../studio/public/index.html#L51) | <code>&lt;div class="split"&gt;&lt;div id="serviceList" class="reveal"&gt;&lt;/div&gt;&lt;figure class="arch reveal"&gt;&lt;img id="serviceImage" loading="lazy" src="art/vows.webp" alt=""&gt;&lt;/figure&gt;&lt;/div&gt;</code> | Accordion root aur usse linked service photo. |
| [52](../../studio/public/index.html#L52) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [53](../../studio/public/index.html#L53) | <code>&lt;section id="gallery" class="space center"&gt;</code> | Portfolio section. |
| [54](../../studio/public/index.html#L54) | <code>&lt;div class="reveal"&gt;&lt;small&gt;The inspiration album&lt;/small&gt;&lt;h2&gt;Colours of &lt;i&gt;celebration&lt;/i&gt;&lt;/h2&gt;</code> | Album ki heading. |
| [55](../../studio/public/index.html#L55) | <code>&lt;p&gt;Explore the looks we can plan together. These are illustrative AI images.&lt;/p&gt;&lt;/div&gt;</code> | Generated samples ko clearly label karo. |
| [56](../../studio/public/index.html#L56) | <code>&lt;div class="tabs" id="filters"&gt;&lt;/div&gt;</code> | Category tabs JS yahan lagata hai. |
| [57](../../studio/public/index.html#L57) | <code>&lt;div class="mosaic"&gt;&lt;/div&gt;</code> | Filtered gallery tiles ka empty mount. |
| [58](../../studio/public/index.html#L58) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [59](../../studio/public/index.html#L59) | <code>&lt;section id="packages" class="space center"&gt;</code> | Packages ka anchor. |
| [60](../../studio/public/index.html#L60) | <code>&lt;div class="reveal"&gt;&lt;small&gt;Choose your planning service&lt;/small&gt;&lt;h2&gt;Wedding &lt;i&gt;packages&lt;/i&gt;&lt;/h2&gt;</code> | Planning services ki heading. |
| [61](../../studio/public/index.html#L61) | <code>&lt;p&gt;Indicative planning fees in INR. Venue, food, production, travel and taxes are extra. We confirm a written quote before booking.&lt;/p&gt;&lt;/div&gt;</code> | Excluded charges aur indicative rates explain karo. |
| [62](../../studio/public/index.html#L62) | <code>&lt;div class="cards"&gt;&lt;/div&gt;</code> | Config se bane cards ka mount. |
| [63](../../studio/public/index.html#L63) | <code>&lt;div class="estimate reveal"&gt;</code> | Calculator wrapper aur reveal hook. |
| [64](../../studio/public/index.html#L64) | <code>&lt;div&gt;&lt;small&gt;Budget calculator&lt;/small&gt;&lt;h3&gt;Your first &lt;i&gt;estimate&lt;/i&gt;&lt;/h3&gt;&lt;p&gt;Planning fee plus a meal budget for one function. Adjust the figures to suit your plans.&lt;/p&gt;&lt;/div&gt;</code> | Estimate mein sirf one meal aur planning fee ka scope. |
| [65](../../studio/public/index.html#L65) | <code>&lt;div class="fields"&gt;</code> | Numeric form grid. |
| [66](../../studio/public/index.html#L66) | <code>&lt;label&gt;Package&lt;select id="tier"&gt;&lt;/select&gt;&lt;/label&gt;</code> | Package choice JS se fill hogi. |
| [67](../../studio/public/index.html#L67) | <code>&lt;label&gt;Guests&lt;input id="guests" type="number" value="100" min="1" max="5000"&gt;&lt;/label&gt;</code> | Guest count boundaries aur starting value. |
| [68](../../studio/public/index.html#L68) | <code>&lt;label&gt;Per plate (₹)&lt;input id="plate" type="number" value="1500" min="1" max="50000"&gt;&lt;/label&gt;</code> | Per plate amount boundaries aur initial rate. |
| [69](../../studio/public/index.html#L69) | <code>&lt;output id="sum" aria-live="polite"&gt;&lt;/output&gt;</code> | Live region total ko announce karega. |
| [70](../../studio/public/index.html#L70) | <code>&lt;a href="#contact" class="textlink" id="useEstimate"&gt;Use in enquiry&lt;/a&gt;&lt;/div&gt;</code> | Selection copy karke form tak jao. |
| [71](../../studio/public/index.html#L71) | <code>&lt;/div&gt;</code> | Is layout ka div yahin band hota hai. |
| [72](../../studio/public/index.html#L72) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [73](../../studio/public/index.html#L73) | <code>&lt;section class="journey space center reveal"&gt;</code> | Timeline reveal container. |
| [74](../../studio/public/index.html#L74) | <code>&lt;svg class="lotus" viewBox="0 0 120 56" aria-hidden="true"&gt;</code> | Decorative lotus vector ka coordinate system. |
| [75](../../studio/public/index.html#L75) | <code>&lt;path d="M60 53 Q34 30 60 3 Q86 30 60 53 M60 53 Q25 48 23 16 Q53 19 60 53 M60 53 Q95 48 97 16 Q67 19 60 53 M60 53 Q14 52 4 32 Q42 33 60 53 M60 53 Q106 52 116 32 Q78 33 60 53"/&gt;</code> | Curved path mein lotus petals draw hote hain. |
| [76](../../studio/public/index.html#L76) | <code>&lt;/svg&gt;</code> | Vector drawing poori hoti hai. |
| [77](../../studio/public/index.html#L77) | <code>&lt;small&gt;Planning together&lt;/small&gt;&lt;h2 class="reveal"&gt;From hello &lt;i&gt;to pheras&lt;/i&gt;&lt;/h2&gt;</code> | Planning journey title. |
| [78](../../studio/public/index.html#L78) | <code>&lt;div class="path"&gt;</code> | Milestone grid banao. |
| [79](../../studio/public/index.html#L79) | <code>&lt;div class="reveal"&gt;&lt;h3&gt;Meet&lt;/h3&gt;Share rituals, dates and budget.&lt;/div&gt;</code> | Meeting mein needs collect hoti hain. |
| [80](../../studio/public/index.html#L80) | <code>&lt;div class="reveal"&gt;&lt;h3&gt;Design&lt;/h3&gt;Choose a venue and a visual direction.&lt;/div&gt;</code> | Design aur venue select hote hain. |
| [81](../../studio/public/index.html#L81) | <code>&lt;div class="reveal"&gt;&lt;h3&gt;Confirm&lt;/h3&gt;Review quotes and the run sheet.&lt;/div&gt;</code> | Proposal aur schedule confirm hote hain. |
| [82](../../studio/public/index.html#L82) | <code>&lt;div class="reveal"&gt;&lt;h3&gt;Celebrate&lt;/h3&gt;Leave the vendor calls to our team.&lt;/div&gt;</code> | Event execution ka step. |
| [83](../../studio/public/index.html#L83) | <code>&lt;/div&gt;&lt;/section&gt;</code> | Milestone aur section dono band karo. |
| [84](../../studio/public/index.html#L84) | <code>&lt;section id="journal" class="space split"&gt;</code> | Journal ka anchor. |
| [85](../../studio/public/index.html#L85) | <code>&lt;figure class="arch reveal"&gt;&lt;img data-parallax loading="lazy" src="art/mehndi.webp" alt="Henna on a bride’s hands surrounded by flowers"&gt;&lt;/figure&gt;</code> | Henna photo ko parallax hook do. |
| [86](../../studio/public/index.html#L86) | <code>&lt;div class="reveal"&gt;&lt;small&gt;The wedding journal&lt;/small&gt;&lt;h2&gt;Stories &amp;amp; &lt;i&gt;ideas&lt;/i&gt;&lt;/h2&gt;</code> | Journal title. |
| [87](../../studio/public/index.html#L87) | <code>&lt;details open&gt;&lt;summary&gt;A courtyard haldi&lt;/summary&gt;</code> | First article default open rakho. |
| [88](../../studio/public/index.html#L88) | <code>&lt;p&gt;Imagine marigold strings above a courtyard and the first dhol beat just after breakfast. Put the low seating in open shade, keep one lane clear for grandparents and set aside a dry room for a change of clothes.&lt;/p&gt;</code> | Courtyard seating idea. |
| [89](../../studio/public/index.html#L89) | <code>&lt;p&gt;Before ordering petals, ask the venue about flowers, water and clean-up. Add that cost to the décor quote.&lt;/p&gt;&lt;/details&gt;</code> | Cost check ka practical tip. |
| [90](../../studio/public/index.html#L90) | <code>&lt;details&gt;&lt;summary&gt;Two families, one sangeet&lt;/summary&gt;</code> | Sangeet planning article. |
| [91](../../studio/public/index.html#L91) | <code>&lt;p&gt;Pair each family’s favourite song with a memory. Let a cousin tell that story while the next group takes the stage. Keep a copy of the music offline and agree on a final cue with the sound team.&lt;/p&gt;&lt;/details&gt;</code> | Music coordination aur backup ka suggestion. |
| [92](../../studio/public/index.html#L92) | <code>&lt;details&gt;&lt;summary&gt;How to compare venue quotes&lt;/summary&gt;</code> | Quote comparison article. |
| [93](../../studio/public/index.html#L93) | <code>&lt;p&gt;Ask for the same headcount, menu and room nights in every proposal. Add setup hours, power, transport, overtime and taxes. Compare the final total and the written cancellation terms before paying an advance.&lt;/p&gt;&lt;/details&gt;</code> | Matching costs ka checklist. |
| [94](../../studio/public/index.html#L94) | <code>&lt;a class="textlink" href="#contact"&gt;Plan a celebration around your story&lt;/a&gt;&lt;/div&gt;</code> | Journal se enquiry tak direct link. |
| [95](../../studio/public/index.html#L95) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [96](../../studio/public/index.html#L96) | <code>&lt;section id="faq" class="space split"&gt;&lt;div class="reveal"&gt;&lt;small&gt;Planning notes&lt;/small&gt;&lt;h2&gt;Your &lt;i&gt;questions&lt;/i&gt;&lt;/h2&gt;&lt;/div&gt;&lt;div id="answers" class="reveal"&gt;&lt;/div&gt;&lt;/section&gt;</code> | FAQ heading aur reusable accordion mount. |
| [97](../../studio/public/index.html#L97) | <code>&lt;section id="contact" class="space split"&gt;</code> | Enquiry section ka anchor. |
| [98](../../studio/public/index.html#L98) | <code>&lt;div class="reveal"&gt;&lt;small&gt;Indore &amp; destinations across India&lt;/small&gt;&lt;h2&gt;Tell us about&lt;br&gt;&lt;i&gt;your wedding.&lt;/i&gt;&lt;/h2&gt;</code> | Contact heading aur service area. |
| [99](../../studio/public/index.html#L99) | <code>&lt;p&gt;Request a proposal for your dates. You can also &lt;a href="portal.html"&gt;sign in first&lt;/a&gt; to track this enquiry and future quotes.&lt;/p&gt;</code> | Sign in karne ka fayda aur portal link. |
| [100](../../studio/public/index.html#L100) | <code>&lt;a class="textlink mail"&gt;&lt;/a&gt;&lt;p id="city"&gt;&lt;/p&gt;&lt;/div&gt;</code> | Config se email aur location aayenge. |
| [101](../../studio/public/index.html#L101) | <code>&lt;form method="post" class="fields reveal" id="lead"&gt;</code> | Lead form JavaScript submit handler se connect hota hai. |
| [102](../../studio/public/index.html#L102) | <code>&lt;label&gt;Your name&lt;input autocomplete="name" required name="name" maxlength="80"&gt;&lt;/label&gt;</code> | Naam required, autofill aur input size bound hai. |
| [103](../../studio/public/index.html#L103) | <code>&lt;label&gt;Phone with country code&lt;input type="tel" autocomplete="tel" required name="phone" placeholder="+91" maxlength="24"&gt;&lt;/label&gt;</code> | Phone field numbers ke saath country code le sakta hai. |
| [104](../../studio/public/index.html#L104) | <code>&lt;label&gt;Wedding date&lt;input type="date" required name="date"&gt;&lt;/label&gt;</code> | Date picker ko JS minimum date deta hai. |
| [105](../../studio/public/index.html#L105) | <code>&lt;label&gt;City or venue&lt;input required name="city" maxlength="90"&gt;&lt;/label&gt;</code> | Venue location required hai. |
| [106](../../studio/public/index.html#L106) | <code>&lt;label&gt;Guest count&lt;input type="number" name="guests" required min="1" max="5000"&gt;&lt;/label&gt;</code> | Guest count database validation ke saath match rakho. |
| [107](../../studio/public/index.html#L107) | <code>&lt;label&gt;Planning service&lt;select name="tier"&gt;&lt;/select&gt;&lt;/label&gt;</code> | Package list config se milti hai. |
| [108](../../studio/public/index.html#L108) | <code>&lt;label class="wide"&gt;Tell us more (optional)&lt;textarea rows="3" name="note" maxlength="700"&gt;&lt;/textarea&gt;&lt;/label&gt;</code> | Optional note length limit. |
| [109](../../studio/public/index.html#L109) | <code>&lt;label hidden&gt;Do not fill&lt;input name="fax" tabindex="-1" autocomplete="off"&gt;&lt;/label&gt;</code> | Hidden bot trap normal visitors ko fill nahi karna. |
| [110](../../studio/public/index.html#L110) | <code>&lt;label class="wide consent"&gt;&lt;input type="checkbox" name="consent" required&gt; I agree to storage of my details for planning and follow-up. &lt;button type="button" id="privacy"&gt;Privacy&lt;/button&gt;&lt;/label&gt;</code> | Consent required hai. Privacy button form submit nahi karta. |
| [111](../../studio/public/index.html#L111) | <code>&lt;button class="gold wide"&gt;Request a proposal&lt;/button&gt;</code> | Form ka primary submit control. |
| [112](../../studio/public/index.html#L112) | <code>&lt;output class="wide" id="result" role="status"&gt;&lt;/output&gt;</code> | Reference ya error ke liye accessible feedback. |
| [113](../../studio/public/index.html#L113) | <code>&lt;/form&gt;</code> | In controls ka form yahan band hota hai. |
| [114](../../studio/public/index.html#L114) | <code>&lt;/section&gt;</code> | Is section ka content yahan tak hai. |
| [115](../../studio/public/index.html#L115) | <code>&lt;/main&gt;</code> | Main landmark poora. |
| [116](../../studio/public/index.html#L116) | <code>&lt;footer&gt;&lt;a href="#home" class="brand"&gt;RKSUNEX Wedding&lt;/a&gt;&lt;a href="#journal"&gt;Journal&lt;/a&gt;&lt;a href="#faq"&gt;FAQs&lt;/a&gt;&lt;button id="terms"&gt;Terms&lt;/button&gt;&lt;a href="portal.html"&gt;My wedding&lt;/a&gt;&lt;button id="replay"&gt;Replay entrance&lt;/button&gt;&lt;button id="motion"&gt;Pause motion&lt;/button&gt;&lt;/footer&gt;</code> | Footer mein journal, FAQ, terms, desk aur motion actions. |
| [117](../../studio/public/index.html#L117) | <code>&lt;dialog id="viewer"&gt;&lt;button class="close" aria-label="Close"&gt;×&lt;/button&gt;&lt;img alt=""&gt;&lt;div class="tabs"&gt;&lt;button id="prev"&gt;Previous&lt;/button&gt;&lt;span&gt;&lt;/span&gt;&lt;button id="next"&gt;Next&lt;/button&gt;&lt;/div&gt;&lt;/dialog&gt;</code> | Image modal mein close aur previous/next controls. |
| [118](../../studio/public/index.html#L118) | <code>&lt;dialog id="notice"&gt;&lt;button class="close" aria-label="Close"&gt;×&lt;/button&gt;&lt;h3&gt;Privacy&lt;/h3&gt;&lt;p&gt;We store the details you submit to answer enquiries and manage your celebration. Authorised planners can see your enquiry. Signing in links new requests to your identifier. Guest submissions stay outside the client portal.&lt;/p&gt;&lt;p&gt;We use a network fingerprint to limit spam and remember if the entrance has played in this tab. Contact us for access, correction or deletion.&lt;/p&gt;&lt;a class="textlink mail"&gt;&lt;/a&gt;&lt;/dialog&gt;</code> | Privacy disclosure aur email link. |
| [119](../../studio/public/index.html#L119) | <code>&lt;dialog id="conditions"&gt;&lt;button class="close" aria-label="Close"&gt;×&lt;/button&gt;&lt;h3&gt;Planning terms&lt;/h3&gt;</code> | Booking terms dialog ki heading. |
| [120](../../studio/public/index.html#L120) | <code>&lt;p&gt;Prices and the meal calculator are indicative. Sending a request does not reserve a venue or date. A booking requires a written agreement and the agreed advance.&lt;/p&gt;</code> | Indicative pricing aur reservation policy. |
| [121](../../studio/public/index.html#L121) | <code>&lt;p&gt;Confirm taxes, payment milestones, changes, cancellation and refund terms in your proposal before signing. Illustrative images show design possibilities. Vendor availability varies.&lt;/p&gt;&lt;a class="textlink mail"&gt;&lt;/a&gt;&lt;/dialog&gt;</code> | Written terms, imagery aur contact ka context. |
| [122](../../studio/public/index.html#L122) | <code>&lt;noscript&gt;Enable JavaScript for the gallery and enquiry form, or email rksunex@gmail.com.&lt;/noscript&gt;</code> | JavaScript off ho to email alternative do. |
| [123](../../studio/public/index.html#L123) | <code>&lt;/body&gt;</code> | Page ka visible document yahan khatam hota hai. |
| [124](../../studio/public/index.html#L124) | <code>&lt;/html&gt;</code> | HTML document band hota hai. |
