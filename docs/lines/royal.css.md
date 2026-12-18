# royal.css

CSS cascade upar se neeche. Same specificity par baad ki matching rule jeetegi.

[Sab files](README.md) · [Source code](../../studio/public/royal.css)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/public/royal.css#L1) | <code>/* Local fonts se photos ke saath lettering bhi offline load ho sakegi. */</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/public/royal.css#L2) | <code>@font-face{font-family:Royal;src:url(art/title.woff);font-display:swap}</code> | Royal normal local font, swap se loading mein fallback dikhega. |
| [3](../../studio/public/royal.css#L3) | <code>@font-face{font-family:Royal;src:url(art/italic.woff);font-style:italic;font-display:swap}</code> | Italic headline ke liye doosri file. |
| [4](../../studio/public/royal.css#L4) | <code>@font-face{font-family:DM;src:url(art/sans.woff);font-display:swap}</code> | DM Sans body text ke liye. |
| [5](../../studio/public/royal.css#L5) | <code>:root{--maroon:#500B18;--wine:#3B0716;--dark:#26040E;--antique:#C69A52;--gold:#E8C98D;--ivory:#F8F4ED;--edge:#C69A5288;--pad:7vw;--serif:Royal,Georgia,serif}</code> | Brand colours, page padding aur serif font sab descendants mein reuse honge. |
| [6](../../studio/public/royal.css#L6) | <code>*{box-sizing:border-box}</code> | Declared width mein border aur padding bhi gino. |
| [7](../../studio/public/royal.css#L7) | <code>html{scroll-behavior:smooth;scroll-padding-top:82px;background:var(--wine);color:var(--ivory)}</code> | Smooth anchors, sticky header ka offset aur default colours. |
| [8](../../studio/public/royal.css#L8) | <code>body{margin:0;font:1rem/1.65 DM,sans-serif;overflow-wrap:anywhere}</code> | Browser margin hatao, readable line height aur long word wrapping do. |
| [9](../../studio/public/royal.css#L9) | <code>button,a,input,select,textarea{font:inherit;color:inherit}</code> | Form controls aur links parent fonts aur colours lete hain. |
| [10](../../studio/public/royal.css#L10) | <code>a,button{cursor:pointer;background:none;border:0;padding:0;text-underline-offset:.32em;transition:color .35s,background .4s,box-shadow .4s,transform .4s}</code> | Button defaults reset karke hover changes smooth karo. |
| [11](../../studio/public/royal.css#L11) | <code>a:focus-visible,button:focus-visible{outline:3px solid #ffe1ab;outline-offset:4px}</code> | Keyboard focus ki high-contrast ring. |
| [12](../../studio/public/royal.css#L12) | <code>a:hover,button:hover,i{color:var(--gold)}</code> | Highlight aur italic ko gold do. |
| [13](../../studio/public/royal.css#L13) | <code>a{text-decoration:none}</code> | Plain navigation se underline hatao. |
| [14](../../studio/public/royal.css#L14) | <code>h1,h2,h3,figure,p{margin:0}</code> | Default margins ki jagah custom spacing milegi. |
| [15](../../studio/public/royal.css#L15) | <code>h1,h2,h3,.brand{font:500 1em/1 var(--serif);letter-spacing:-.028em}</code> | Heading family aur tight letter spacing set karo. |
| [16](../../studio/public/royal.css#L16) | <code>h1{font-size:clamp(4rem,6.75vw,9rem);margin:30px 0 44px}</code> | Hero size viewport ke saath badhe aur min/max mein rahe. |
| [17](../../studio/public/royal.css#L17) | <code>h2{font-size:clamp(3rem,5.35vw,7rem);margin:18px 0 32px}</code> | Section headings ka fluid size. |
| [18](../../studio/public/royal.css#L18) | <code>h3{font-size:clamp(2rem,2.8vw,3rem);margin:12px 0}</code> | Subheadings ki size aur margins. |
| [19](../../studio/public/royal.css#L19) | <code>p{max-width:57ch;margin:1em 0;color:#f6e6d7de;line-height:1.8}</code> | Paragraph ki line length aur reading space control karo. |
| [20](../../studio/public/royal.css#L20) | <code>p a,.textlink,#privacy{text-decoration:underline;color:var(--gold)}</code> | Inline links ko underline se pehchaan do. |
| [21](../../studio/public/royal.css#L21) | <code>small,.eyebrow,.scroll{color:var(--gold);font: .8125rem/1.5 DM,sans-serif;letter-spacing:.21em;text-transform:uppercase}</code> | Small section labels mein tracking aur capitals. |
| [22](../../studio/public/royal.css#L22) | <code>.skip{position:fixed;left:2%;top:-200px;background:black;padding:1em;z-index:55}</code> | Keyboard shortcut ko initial screen ke upar rakho. |
| [23](../../studio/public/royal.css#L23) | <code>.skip:focus{top:12px}</code> | Focus par shortcut visible karo. |
| [24](../../studio/public/royal.css#L24) | <code>header,footer,nav,.brand,.actions,.controls,.tabs{display:flex;align-items:center}</code> | Related controls ko ek row mein centre karo. |
| [25](../../studio/public/royal.css#L25) | <code>header,footer{justify-content:space-between;gap:20px;padding:14px 5.5%;background:linear-gradient(100deg,var(--dark),var(--maroon),var(--dark));border-block:1px solid var(--edge)}</code> | Full-width brand bars ki spacing aur maroon gradient. |
| [26](../../studio/public/royal.css#L26) | <code>header{position:sticky;top:0;z-index:10;backdrop-filter:blur(14px)}</code> | Scroll par navigation upar dikhe. |
| [27](../../studio/public/royal.css#L27) | <code>.brand{gap:9px;color:#ffdc98;font-size:1.65rem;letter-spacing:.04em;text-align:center}</code> | Logo text gold aur centred. |
| [28](../../studio/public/royal.css#L28) | <code>.brand img{width:60px}</code> | Desktop mark width. |
| [29](../../studio/public/royal.css#L29) | <code>.brand i{display:block;font-size:1.32rem;letter-spacing:0}</code> | Wedding subtitle chhota aur alag line par. |
| [30](../../studio/public/royal.css#L30) | <code>.brand i:before,.brand i:after{content:'';display:inline-block;width:20px;height:1px;background:var(--edge);vertical-align:middle;margin:0 6px}</code> | Dono taraf decorative rules draw karo. |
| [31](../../studio/public/royal.css#L31) | <code>nav{gap:clamp(20px,2.8vw,60px)}</code> | Available width se links ka gap badlo. |
| [32](../../studio/public/royal.css#L32) | <code>nav a{position:relative;font-size:.975rem}</code> | Underline ka positioning anchor aur nav font. |
| [33](../../studio/public/royal.css#L33) | <code>nav a:after{content:'';position:absolute;bottom:-8px;left:0;width:100%;height:1px;background:var(--gold);transform:scaleX(0);transition:.4s}</code> | Initially collapsed underline. |
| [34](../../studio/public/royal.css#L34) | <code>nav a.active:after,nav a:hover:after{transform:scaleX(1)}</code> | Active aur hover par underline kholo. |
| [35](../../studio/public/royal.css#L35) | <code>#burger{display:none}</code> | Desktop par menu toggle chhupa hai. |
| [36](../../studio/public/royal.css#L36) | <code>.actions,.tabs{gap:1rem}</code> | Buttons ke beech consistent gap. |
| [37](../../studio/public/royal.css#L37) | <code>.gold,.outline{display:inline-flex;justify-content:center;align-items:center;padding:.95rem 1.85rem;border-radius:2px;border:1px solid var(--gold);line-height:1.4;position:relative;overflow:hidden}</code> | Primary aur secondary actions ka common size, border aur clip. |
| [38](../../studio/public/royal.css#L38) | <code>.gold{background:linear-gradient(110deg,#dfaa61,#ffe4aa,#e4b06c);color:#350613;font-weight:600}</code> | Main action mein metallic gradient aur dark text. |
| [39](../../studio/public/royal.css#L39) | <code>.outline{background:#290a1555}</code> | Secondary action ki translucent fill. |
| [40](../../studio/public/royal.css#L40) | <code>header .outline{padding:.65rem 1.55rem;color:var(--gold);font-size:.94rem}</code> | Header button compact rakho. |
| [41](../../studio/public/royal.css#L41) | <code>.gold:after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent,#fff8,transparent);transform:translateX(-120%);transition:transform .7s}</code> | Gold action ke bahar shimmer layer rakho. |
| [42](../../studio/public/royal.css#L42) | <code>.gold:hover:after{transform:translateX(120%)}</code> | Hover par shimmer ko across le jao. |
| [43](../../studio/public/royal.css#L43) | <code>.gold:hover,.outline:hover{transform:translateY(-3px);box-shadow:0 4px 25px #efa44733;color:var(--dark);background:var(--gold)}</code> | Hover par elevation aur shadow. |
| [44](../../studio/public/royal.css#L44) | <code>/* Hero ke layers mein photo, shade, petals aur readable text independent hain. */</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [45](../../studio/public/royal.css#L45) | <code>#home{isolation:isolate;position:relative;display:flex;align-items:center;min-height:max(610px,calc(100svh - 89px));padding:90px var(--pad) 125px;overflow:hidden;border-bottom:1px solid var(--gold)}</code> | Hero ka apna stacking context. Screen se header height ghata kar space do. |
| [46](../../studio/public/royal.css#L46) | <code>.slides,.slides img,.slides:after,.petals{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}</code> | Photo, shade aur petal layers edges tak phailti hain, clicks neeche jaate hain. |
| [47](../../studio/public/royal.css#L47) | <code>.slides{z-index:-2;background:#31050e}</code> | Slide layer ko title ke peeche rakho. |
| [48](../../studio/public/royal.css#L48) | <code>.slides img{object-fit:cover;object-position:68% center;opacity:0;transition:opacity 1.6s}</code> | Photo proportion bachao aur opacity crossfade lagao. |
| [49](../../studio/public/royal.css#L49) | <code>.slides img.current{opacity:1;animation:camera 12s ease-in-out both}</code> | Active slide par slow zoom. |
| [50](../../studio/public/royal.css#L50) | <code>.slides:after{content:'';background:linear-gradient(90deg,#24000de0 0%,#390114a3 35%,transparent 68%),linear-gradient(0deg,#21000cbb,transparent 36%)}</code> | Overlay contrast se heading padhne layak rakho. |
| [51](../../studio/public/royal.css#L51) | <code>.eyebrow{display:flex;align-items:center;gap:16px;letter-spacing:.26em}</code> | Location text ko decorative line ke paas rakho. |
| [52](../../studio/public/royal.css#L52) | <code>.eyebrow:before{content:'';width:54px;height:1px;background:var(--gold);box-shadow:0 0 10px #e4ab55}</code> | Gold hairline accent. |
| [53](../../studio/public/royal.css#L53) | <code>.heroCopy{position:relative;text-shadow:0 2px 16px #1c0108aa}</code> | Text ko photo se shadow ke zariye alag rakho. |
| [54](../../studio/public/royal.css#L54) | <code>.heroCopy .actions{text-shadow:none}</code> | Buttons par heading ki shadow hatao. |
| [55](../../studio/public/royal.css#L55) | <code>.heroCopy&gt;*{animation:lift 1.15s .12s both}</code> | Hero group ka fade aur rise. |
| [56](../../studio/public/royal.css#L56) | <code>.heroCopy h1{animation-delay:.28s}</code> | Heading ko thoda delay do. |
| [57](../../studio/public/royal.css#L57) | <code>.heroCopy .actions{animation-delay:.46s}</code> | Actions uske baad aayen. |
| [58](../../studio/public/royal.css#L58) | <code>.controls{position:absolute;bottom:36px;left:var(--pad);right:var(--pad);justify-content:space-between;font-size:.85rem}</code> | Controls ko bottom par spread karo. |
| [59](../../studio/public/royal.css#L59) | <code>#dots{display:flex;gap:10px}</code> | Slide selectors ki row. |
| [60](../../studio/public/royal.css#L60) | <code>#dots button{padding:12px 0}</code> | Thin indicators ka tap area badhao. |
| [61](../../studio/public/royal.css#L61) | <code>#dots button:before{content:'';display:block;height:2px;width:34px;background:#ffedcb66;transition:.6s}</code> | Inactive progress line. |
| [62](../../studio/public/royal.css#L62) | <code>#dots button[aria-pressed=true]:before{width:66px;background:var(--gold)}</code> | Selected line ko lamba aur gold banao. |
| [63](../../studio/public/royal.css#L63) | <code>.scroll{position:absolute;left:50%;transform:translateX(-50%);font-size:.75rem;color:#ffead1}</code> | Scroll hint centre karo. |
| [64](../../studio/public/royal.css#L64) | <code>.scroll:after{content:'';display:block;width:1px;height:36px;position:absolute;left:50%;top:26px;background:var(--gold);animation:line 2s infinite;transform-origin:top}</code> | Neeche ki line ka pulse. |
| [65](../../studio/public/royal.css#L65) | <code>#pause,#motion{letter-spacing:.05em}</code> | Motion label ki spacing. |
| [66](../../studio/public/royal.css#L66) | <code>#pause:before{content:'Ⅱ';color:var(--gold);margin-right:8px}</code> | Pause icon pseudo-element. |
| [67](../../studio/public/royal.css#L67) | <code>.still #pause:before{content:'▷'}</code> | Paused state par play icon. |
| [68](../../studio/public/royal.css#L68) | <code>.petal{position:absolute;top:-5%;width:14px;height:20px;border-radius:95% 4% 90% 12%;background:radial-gradient(at 30% 10%,#ff7280,#a80027 63%,#580518);animation:fall 12s linear infinite}</code> | WebGL unavailable ho to CSS se falling petal shape. |
| [69](../../studio/public/royal.css#L69) | <code>.space{padding:clamp(72px,8vw,150px) var(--pad);position:relative}</code> | Responsive section padding. |
| [70](../../studio/public/royal.css#L70) | <code>.split{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8vw}</code> | Equal columns aur responsive gap. |
| [71](../../studio/public/royal.css#L71) | <code>#story,#packages,#faq{background:radial-gradient(ellipse at 28% 44%,#701429,transparent 64%),var(--wine)}</code> | Story, pricing aur FAQ mein radial highlight. |
| [72](../../studio/public/royal.css#L72) | <code>#services,#gallery{background:var(--dark)}</code> | Services aur gallery ka base. |
| [73](../../studio/public/royal.css#L73) | <code>#services{padding-bottom:55px}</code> | Service area ki lower spacing. |
| [74](../../studio/public/royal.css#L74) | <code>#services h2{margin-bottom:54px}</code> | List se heading ki doori. |
| [75](../../studio/public/royal.css#L75) | <code>#gallery{background:linear-gradient(var(--dark),#490819 64%,var(--wine))}</code> | Gallery ka background colour progression. |
| [76](../../studio/public/royal.css#L76) | <code>.arch{aspect-ratio:1/1.1;overflow:hidden;padding:9px;border:1px solid var(--gold);border-radius:50% 50% 2px 2px / 44% 44% 2px 2px}</code> | Arch outline aur rounded crop. |
| [77](../../studio/public/royal.css#L77) | <code>.arch img,.mosaic img{display:block;object-fit:cover;width:100%;height:100%;border-radius:inherit;transition:transform 1.2s}</code> | Image container ko bina distortion cover kare. |
| [78](../../studio/public/royal.css#L78) | <code>.arch:hover img,.mosaic button:hover img{transform:scale(1.055)}</code> | Hover par image zoom. |
| [79](../../studio/public/royal.css#L79) | <code>details{border-bottom:1px solid var(--edge);padding:17px 0}</code> | Accordion rows ke separators. |
| [80](../../studio/public/royal.css#L80) | <code>summary{cursor:pointer;display:flex;justify-content:space-between;gap:1em;align-items:center;list-style:none;font:clamp(1.5rem,2.1vw,2.3rem)/1.1 var(--serif)}</code> | Summary ko keyboard-friendly native control hi rakho, indicator side mein hai. |
| [81](../../studio/public/royal.css#L81) | <code>summary::-webkit-details-marker{display:none}</code> | WebKit default triangle hatao. |
| [82](../../studio/public/royal.css#L82) | <code>summary:after{content:'+';color:var(--gold);transition:.4s}</code> | Custom plus indicator draw karo. |
| [83](../../studio/public/royal.css#L83) | <code>details[open] summary{color:var(--gold)}</code> | Expanded label gold. |
| [84](../../studio/public/royal.css#L84) | <code>details[open] summary:after{transform:rotate(45deg)}</code> | Plus ko cross mein rotate karo. |
| [85](../../studio/public/royal.css#L85) | <code>details[open] p{animation:lift .5s both}</code> | Answer ke khulne par rise. |
| [86](../../studio/public/royal.css#L86) | <code>.center{text-align:center}</code> | Centre alignment utility. |
| [87](../../studio/public/royal.css#L87) | <code>.center p{margin:1em auto}</code> | Short paragraphs ko centre karo. |
| [88](../../studio/public/royal.css#L88) | <code>.tabs{flex-wrap:wrap;justify-content:center;margin:32px 0;gap:clamp(14px,3vw,40px)}</code> | Narrow screen par tabs wrap karein. |
| [89](../../studio/public/royal.css#L89) | <code>.tabs button{padding:6px 0;border-bottom:1px solid transparent}</code> | Border ki space pehle reserve karo. |
| [90](../../studio/public/royal.css#L90) | <code>.tabs [aria-pressed=true]{color:var(--gold);border-color:currentColor}</code> | Selected tab ko gold underline do. |
| [91](../../studio/public/royal.css#L91) | <code>.mosaic{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;grid-auto-rows:23vw}</code> | Teen-column gallery aur proportional rows. |
| [92](../../studio/public/royal.css#L92) | <code>.mosaic button{position:relative;overflow:hidden}</code> | Caption ka positioning context, zoom clip karo. |
| [93](../../studio/public/royal.css#L93) | <code>.mosaic button:first-child,.mosaic button:nth-child(5){grid-row:span 2}</code> | Portrait-style tiles do rows lete hain. |
| [94](../../studio/public/royal.css#L94) | <code>.mosaic button:nth-child(8){grid-column:span 2}</code> | Wide tile do columns leta hai. |
| [95](../../studio/public/royal.css#L95) | <code>.mosaic button:only-child{grid-row:auto}</code> | Single result normal height leta hai. |
| [96](../../studio/public/royal.css#L96) | <code>.mosaic span{position:absolute;inset:auto 0 0;padding:55px 8px 18px;background:linear-gradient(transparent,#20010cd9);font:1.6rem var(--serif);color:white}</code> | Caption ke neeche dark gradient se contrast. |
| [97](../../studio/public/royal.css#L97) | <code>dialog{background:var(--wine);color:inherit;padding:36px;border:1px solid var(--edge);max-width:92vw}</code> | Modal ki background aur boundary. |
| [98](../../studio/public/royal.css#L98) | <code>dialog::backdrop{background:#190009ee;backdrop-filter:blur(6px)}</code> | Open dialog ke peeche page dim karo. |
| [99](../../studio/public/royal.css#L99) | <code>dialog[open]{animation:lift .45s}</code> | Opening dialog ko lift karo. |
| [100](../../studio/public/royal.css#L100) | <code>dialog img{display:block;max-width:80vw;max-height:67vh;margin:auto}</code> | Large photo ko viewport ke andar fit karo. |
| [101](../../studio/public/royal.css#L101) | <code>dialog .tabs{margin:18px auto 0}</code> | Modal controls ki spacing. |
| [102](../../studio/public/royal.css#L102) | <code>.close{font-size:2rem;position:absolute;right:6px;top:0;line-height:1}</code> | Close control ko corner mein rakho. |
| [103](../../studio/public/royal.css#L103) | <code>.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:50px auto;perspective:1200px}</code> | Package cards ke liye four columns aur 3D perspective. |
| [104](../../studio/public/royal.css#L104) | <code>.cards article{display:flex;flex-direction:column;align-items:center;background:linear-gradient(145deg,#600b1b,#27060f);border:1px solid var(--edge);padding:34px 18px;transition:transform .5s,border-color .5s}</code> | Har card ke contents vertical align karo. |
| [105](../../studio/public/royal.css#L105) | <code>.cards article:before{content:'✧';font-size:2rem;color:var(--gold)}</code> | Star ornament lagao. |
| [106](../../studio/public/royal.css#L106) | <code>.cards article:hover{transform:rotateY(-4deg) translateY(-7px);border-color:var(--gold)}</code> | Hover par halka tilt aur lift. |
| [107](../../studio/public/royal.css#L107) | <code>.cards ul{margin:18px auto 28px;padding:0;list-style:none}</code> | Features ki default bullets hatao. |
| [108](../../studio/public/royal.css#L108) | <code>.cards li{padding:7px 0;border-top:1px solid #ffd1982e}</code> | List rows ko separators do. |
| [109](../../studio/public/royal.css#L109) | <code>.cards button{margin-top:auto}</code> | Unequal copy ke bawajood buttons ko bottom par rakho. |
| [110](../../studio/public/royal.css#L110) | <code>.price,#sum{color:var(--gold);font-size:1.4rem}</code> | Estimate aur fees ka shared gold highlight. |
| [111](../../studio/public/royal.css#L111) | <code>.estimate{padding:42px;background:#23030b88;border-block:1px solid var(--edge);display:grid;grid-template-columns:2fr 3fr;gap:40px;text-align:left}</code> | Budget box ko alag visual area do. |
| [112](../../studio/public/royal.css#L112) | <code>.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}</code> | Do responsive columns. Minmax zero se inputs overflow nahi karte. |
| [113](../../studio/public/royal.css#L113) | <code>.fields label{font-size:.93rem}</code> | Label text ko compact rakho. |
| [114](../../studio/public/royal.css#L114) | <code>.wide,#sum{grid-column:1/-1}</code> | Wide field aur sum saare columns lete hain. |
| [115](../../studio/public/royal.css#L115) | <code>input,textarea,select{border:1px solid var(--edge);background:#25010b99;display:block;padding:12px;width:100%;margin-top:6px;font-size:1rem;color-scheme:dark;border-radius:2px}</code> | Form elements ko dark theme aur readable border do. |
| [116](../../studio/public/royal.css#L116) | <code>select{appearance:none;background:#300610 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='wheat'/%3E%3C/svg%3E") no-repeat right 12px center;padding-right:32px}</code> | Native dropdown ka custom SVG arrow. |
| [117](../../studio/public/royal.css#L117) | <code>input[type=checkbox]{display:inline;width:auto;accent-color:var(--gold)}</code> | Checkbox inline aur gold tick. |
| [118](../../studio/public/royal.css#L118) | <code>#contact,.journey{background:linear-gradient(#200410b8,#240510ee),url(art/lake.webp) center/cover}</code> | Timeline aur contact ke liye tinted photography. |
| [119](../../studio/public/royal.css#L119) | <code>#contact{background-image:linear-gradient(100deg,#300310d9,#21040dfc),url(art/table.webp)}</code> | Contact mein table photo ke upar readable overlay. |
| [120](../../studio/public/royal.css#L120) | <code>.path{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--gold);margin-top:68px}</code> | Journey mein chaar steps ek line par. |
| [121](../../studio/public/royal.css#L121) | <code>.path div{position:relative;padding:20px}</code> | Milestone ka anchor aur padding. |
| [122](../../studio/public/royal.css#L122) | <code>.path div:before{content:'◆';color:var(--gold);position:absolute;top:-14px;left:48%}</code> | Timeline point diamond mark hai. |
| [123](../../studio/public/royal.css#L123) | <code>footer{flex-wrap:wrap;padding-block:42px}</code> | Footer links ko wrap hone do. |
| [124](../../studio/public/royal.css#L124) | <code>.watch{opacity:0;transform:translateY(35px);transition:opacity .85s,transform .85s}</code> | Observer ke liye start state neeche aur transparent. |
| [125](../../studio/public/royal.css#L125) | <code>.watch.in{opacity:1;transform:none}</code> | Viewport mein aane par final position. |
| [126](../../studio/public/royal.css#L126) | <code>@keyframes lift{from{opacity:0;transform:translateY(26px)}}</code> | Rise animation ka initial frame. |
| [127](../../studio/public/royal.css#L127) | <code>@keyframes camera{from{transform:scale(1.085)}to{transform:scale(1)}}</code> | Photo dheere se natural size par aaye. |
| [128](../../studio/public/royal.css#L128) | <code>@keyframes line{50%{transform:scaleY(.24)}}</code> | Scroll hint ek pal chhota ho. |
| [129](../../studio/public/royal.css#L129) | <code>@keyframes fall{to{transform:translate(16vw,115vh) rotateX(610deg) rotateZ(420deg)}}</code> | Petal neeche jaate hue rotate ho. |
| [130](../../studio/public/royal.css#L130) | <code>@media(max-width:1050px){</code> | Compact laptop ki breakpoint. |
| [131](../../studio/public/royal.css#L131) | <code>.cards{grid-template-columns:1fr 1fr}</code> | Packages do columns mein. |
| [132](../../studio/public/royal.css#L132) | <code>nav{gap:14px}</code> | Navigation gap kam karo. |
| [133](../../studio/public/royal.css#L133) | <code>header{padding-inline:3%}</code> | Header edge space kam karo. |
| [134](../../studio/public/royal.css#L134) | <code>.split{gap:5vw}</code> | Split layout ko zyada room do. |
| [135](../../studio/public/royal.css#L135) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [136](../../studio/public/royal.css#L136) | <code>@media(max-width:900px), (max-width:1024px) and (orientation:portrait){</code> | Narrow ya portrait tablet rule. |
| [137](../../studio/public/royal.css#L137) | <code>#burger{display:block}</code> | Menu button ab visible hai. |
| [138](../../studio/public/royal.css#L138) | <code>nav{display:none;position:absolute;top:100%;left:0;width:100%;background:var(--wine);padding:24px;flex-direction:column}</code> | Closed menu ko header ke neeche position karo. |
| [139](../../studio/public/royal.css#L139) | <code>nav.open{display:flex;animation:lift .4s}</code> | Open class par dropdown animate karo. |
| [140](../../studio/public/royal.css#L140) | <code>.estimate,.split{grid-template-columns:1fr}</code> | Estimator aur split layout stack hote hain. |
| [141](../../studio/public/royal.css#L141) | <code>#home{align-items:flex-end;min-height:calc(100svh - 76px);padding:230px 6% 105px}</code> | Hero copy neeche rakho taaki faces dikhein. |
| [142](../../studio/public/royal.css#L142) | <code>.slides img{object-position:81% center}</code> | Portrait crop mein couple ki taraf focus shift karo. |
| [143](../../studio/public/royal.css#L143) | <code>.slides:after{background:linear-gradient(transparent 22%,#31020aa6 53%,#20030cf7 95%)}</code> | Mobile text ke peeche vertical dark shade. |
| [144](../../studio/public/royal.css#L144) | <code>.scroll{display:none}</code> | Scroll hint hata kar space bachao. |
| [145](../../studio/public/royal.css#L145) | <code>.arch{max-width:480px;width:100%;margin:auto}</code> | Arch ko centre aur width limit do. |
| [146](../../studio/public/royal.css#L146) | <code>.path{grid-template-columns:1fr 1fr;border:0;margin-top:30px}</code> | Timeline ko do columns mein rakho. |
| [147](../../studio/public/royal.css#L147) | <code>.path div{border-top:1px solid var(--gold)}</code> | Har step ko apna border do. |
| [148](../../studio/public/royal.css#L148) | <code>#serviceImage{max-height:460px}</code> | Photo zyada height na le. |
| [149](../../studio/public/royal.css#L149) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [150](../../studio/public/royal.css#L150) | <code>@media(max-width:620px){</code> | Small phone breakpoint. |
| [151](../../studio/public/royal.css#L151) | <code>.brand{font-size:1.19rem;gap:4px}</code> | Brand name compact karo. |
| [152](../../studio/public/royal.css#L152) | <code>.brand img{width:43px}</code> | Mobile mark ki default width. |
| [153](../../studio/public/royal.css#L153) | <code>.brand i{font-size:1rem}</code> | Subtitle size ghatao. |
| [154](../../studio/public/royal.css#L154) | <code>.brand i:before,.brand i:after{width:12px}</code> | Title ke decorative strokes chhote karo. |
| [155](../../studio/public/royal.css#L155) | <code>header .outline{padding:8px 10px;font-size:.85rem}</code> | Sign-in ke liye compact spacing. |
| [156](../../studio/public/royal.css#L156) | <code>header,.actions{gap:10px}</code> | Menu aur action spacing reduce karo. |
| [157](../../studio/public/royal.css#L157) | <code>#home{padding-top:42svh}</code> | Hero ke upar photo ke liye room chhodo. |
| [158](../../studio/public/royal.css#L158) | <code>h1{font-size:10.4vw;margin:19px 0 26px}</code> | Heading phone width ke proportion mein rakho. |
| [159](../../studio/public/royal.css#L159) | <code>.heroCopy .actions a{font-size:.875rem;padding:14px 12px}</code> | Actions ko row mein fit karo. |
| [160](../../studio/public/royal.css#L160) | <code>.eyebrow{font-size:.75rem;letter-spacing:.16em}</code> | Location label ki tracking reduce karo. |
| [161](../../studio/public/royal.css#L161) | <code>.eyebrow:before{width:24px}</code> | Accent line chhoti karo. |
| [162](../../studio/public/royal.css#L162) | <code>.mosaic{grid-template-columns:1fr 1fr;gap:8px;grid-auto-rows:45vw}</code> | Mobile album do columns mein. |
| [163](../../studio/public/royal.css#L163) | <code>.mosaic button:nth-child(8){grid-column:auto}</code> | Wide item ko single column karo. |
| [164](../../studio/public/royal.css#L164) | <code>.mosaic span{font-size:1.22rem}</code> | Caption size chhota karo. |
| [165](../../studio/public/royal.css#L165) | <code>.cards,.fields,.path{grid-template-columns:1fr}</code> | Form, package aur timeline single column mein. |
| [166](../../studio/public/royal.css#L166) | <code>.estimate{padding:24px}</code> | Budget panel ki padding ghatao. |
| [167](../../studio/public/royal.css#L167) | <code>footer{flex-direction:column}</code> | Footer links ko stack karo. |
| [168](../../studio/public/royal.css#L168) | <code>dialog{padding:32px 15px}</code> | Dialog ko chhoti screen mein fit karo. |
| [169](../../studio/public/royal.css#L169) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [170](../../studio/public/royal.css#L170) | <code>@media(max-width:390px){.heroCopy .actions{flex-wrap:wrap}.heroCopy .actions a{padding:12px 8px}.brand img{width:32px}}</code> | Chhoti width par CTA wrap kar sake aur spacing ghate. |
| [171](../../studio/public/royal.css#L171) | <code>@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}.petals{display:none}.watch{opacity:1;transform:none}}</code> | OS reduced motion par transitions band, content visible. |
| [172](../../studio/public/royal.css#L172) | <code>.still *{animation:none!important;transition:none!important}</code> | Manual pause par animations aur transitions roko. |
| [173](../../studio/public/royal.css#L173) | <code>.still .watch{opacity:1;transform:none}</code> | Unrevealed content bhi pause par dikhao. |
| [174](../../studio/public/royal.css#L174) | <code>.still,.still *{scroll-behavior:auto}</code> | Pause mein anchor scrolling instant karo. |
| [175](../../studio/public/royal.css#L175) | <code>.still .petals{display:none}</code> | Petals chhupao. |
| [176](../../studio/public/royal.css#L176) | <code>/* Reusable palace entrance, CSS perspective gives both leaves separate hinges. */</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [177](../../studio/public/royal.css#L177) | <code>.gate{position:fixed;inset:0;z-index:40;perspective:145vw;pointer-events:none;display:grid;place-items:center}</code> | Full screen 3D entrance aur perspective. |
| [178](../../studio/public/royal.css#L178) | <code>.gate div{position:absolute;inset:0 50% 0 0;transform-origin:left;animation:unfold 1.8s .36s cubic-bezier(.6,.03,.17,1) both;background:linear-gradient(90deg,#26010c9c,transparent,#25010c8a),url(art/filigree.svg) center/110px,radial-gradient(#750e21,#30020c);border:5px ridge #bd8b4f;box-shadow:inset 0 0 84px #24030e}</code> | Left panel hinge, filigree pattern aur carved edge. |
| [179](../../studio/public/royal.css#L179) | <code>.gate div+div{inset:0 0 0 50%;transform-origin:right;--swing:104deg}</code> | Second panel ka hinge right hai. Angle opposite hai. |
| [180](../../studio/public/royal.css#L180) | <code>.gate div:before{content:'';position:absolute;inset:6% 9%;border:4px double #d29052;border-radius:50% 50% 2% 2% / 30% 30% 2% 2%;outline:1px solid #d29052;outline-offset:12px}</code> | Panel par arched frame draw karo. |
| [181](../../studio/public/royal.css#L181) | <code>.gate img{position:relative;width:min(36vw,235px);border-radius:50%;padding:1.5rem;background:#420816;outline:4px double var(--gold);animation:seal 1s both}</code> | Logo ko centre mein medallion jaisa rakho. |
| [182](../../studio/public/royal.css#L182) | <code>.gate button{pointer-events:auto;position:absolute;bottom:20px;right:20px;background:var(--dark);padding:6px 20px}</code> | Skip ko clickable rakho, baaki decorative overlay touch pass karta hai. |
| [183](../../studio/public/royal.css#L183) | <code>@keyframes seal{0%{transform:scale(.8)}45%{opacity:1}100%{transform:scale(1.23);opacity:0}}</code> | Logo badhta hai aur fade hota hai. |
| [184](../../studio/public/royal.css#L184) | <code>@keyframes unfold{to{transform:rotateY(var(--swing,-104deg))}}</code> | RotateY darwaze kholta hai. |
| [185](../../studio/public/royal.css#L185) | <code>.still .gate{display:none}</code> | Pause par gate hatao. |
| [186](../../studio/public/royal.css#L186) | <code>#services,#packages{background-size:180% 160%;animation:hue 13s ease-in-out infinite alternate}</code> | Background ko bada karke movement ki jagah do. |
| [187](../../studio/public/royal.css#L187) | <code>#services{background-image:linear-gradient(130deg,var(--dark),var(--maroon),var(--dark))}</code> | Exact palette se service gradient. |
| [188](../../studio/public/royal.css#L188) | <code>@keyframes hue{to{background-position:95% 80%}}</code> | Colour layers ki position shift karo. |
| [189](../../studio/public/royal.css#L189) | <code>@media(prefers-reduced-motion:reduce){.gate{display:none}}</code> | OS reduced par entrance band. |
| [190](../../studio/public/royal.css#L190) | <code>h1 i{display:inline-block}</code> | Italic line ka mask ek box par lage. |
| [191](../../studio/public/royal.css#L191) | <code></code> | Do hisson ke beech padhne ka gap. |
| [192](../../studio/public/royal.css#L192) | <code>#journal{background:var(--dark)}</code> | Journal background. |
| [193](../../studio/public/royal.css#L193) | <code>#journal .arch{aspect-ratio:1/1}</code> | Journal ka square photo frame. |
| [194](../../studio/public/royal.css#L194) | <code>#journal details{text-align:left}</code> | Articles ko left align karo. |
| [195](../../studio/public/royal.css#L195) | <code>.lotus{display:block;width:98px;margin:0 auto 22px;stroke:var(--gold);fill:none;stroke-width:1.1}</code> | Gold outlined lotus SVG centre karo. |
| [196](../../studio/public/royal.css#L196) | <code>.in .lotus path{stroke-dasharray:400;animation:draw 2s ease-out both}</code> | Viewport entry par outline drawing chalao. |
| [197](../../studio/public/royal.css#L197) | <code>@keyframes draw{from{stroke-dashoffset:400}to{stroke-dashoffset:0}}</code> | Stroke dash ko visible position par lao. |
| [198](../../studio/public/royal.css#L198) | <code>[data-parallax]{will-change:translate}</code> | Photo movement ka browser ko hint. |
| [199](../../studio/public/royal.css#L199) | <code>footer{row-gap:20px}</code> | Wrapped footer rows ka gap. |
| [200](../../studio/public/royal.css#L200) | <code>.brand img{aspect-ratio:1;object-fit:contain;filter:drop-shadow(0 1px 5px #c69a5236)}</code> | Naye logo ka proportion aur shadow. |
| [201](../../studio/public/royal.css#L201) | <code>@media(max-width:390px){.brand img{width:39px}}</code> | Extra small devices par crest ko readable rakho. |
| [202](../../studio/public/royal.css#L202) | <code>@media(max-width:350px){.brand{font-size:1rem}.brand img{width:32px}}</code> | 320px ke aas paas brand aur mark chhote karo. |
| [203](../../studio/public/royal.css#L203) | <code>.still h1 i{clip-path:none!important}</code> | Pause click par poori tagline dikhao. |
| [204](../../studio/public/royal.css#L204) | <code>@media(prefers-reduced-motion:reduce){h1 i{clip-path:none!important}}</code> | Device preference change par bhi mask hatao. |
| [205](../../studio/public/royal.css#L205) | <code>@media(max-width:620px){.gate img{width:45vw;padding:1rem}}</code> | Mobile entrance mein logo bada rakho. |
| [206](../../studio/public/royal.css#L206) | <code>h1 i.revealed{clip-path:none!important}</code> | Intro close hone ke baad clip ko turant clear karo. |
