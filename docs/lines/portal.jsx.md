# portal.jsx

React 19 desk. Neeche se createRoot, phir Desk, phir uske child components padhein.

[Sab files](README.md) · [Source code](../../studio/src/portal.jsx)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/src/portal.jsx#L1) | <code>// React ke built-in hooks state aur data loading sambhalte hain. Neeche wale components hamare hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/src/portal.jsx#L2) | <code>import React,{useState,useEffect} from 'react';</code> | React library se state aur side effects ke hooks lo. |
| [3](../../studio/src/portal.jsx#L3) | <code>import {createRoot} from 'react-dom/client';</code> | React DOM ka createRoot browser element ko component tree se jodega. |
| [4](../../studio/src/portal.jsx#L4) | <code>const csrf = document.querySelector('meta[name=csrf-token]')?.content;</code> | Laravel ka meta token mile to local email login mode chunna hai. |
| [5](../../studio/src/portal.jsx#L5) | <code>const money = value =&gt; '₹'+Number(value&#124;&#124;0).toLocaleString('en-IN');</code> | Apna money amount ko Indian grouping aur rupee sign deta hai. |
| [6](../../studio/src/portal.jsx#L6) | <code>const metrics = {quote:'Quoted',booking:'Confirmed',paid:'Received',refunds:'Refunded',expenses:'Expenses',recognized:'Revenue earned'};</code> | Finance keys ki labels se edit fields aur totals dono banenge. |
| [7](../../studio/src/portal.jsx#L7) | <code>const client = {stage:'Stage',quote:'Quote',booking:'Booking',paid:'Paid',refunds:'Refunded',proposal:'Proposal',invoice:'Invoice / receipts',coordinator:'Coordinator',schedule:'Event schedule'};</code> | Client ko dikhne wale headings ki list. Asli permission server enforce karta hai. |
| [8](../../studio/src/portal.jsx#L8) | <code>const work = {coordinator:'Coordinator &amp; phone',schedule:'Schedule for client',followup:'Next follow-up',notes:'Call notes',tasks:'Event tasks',vendors:'Vendors &amp; bills'};</code> | Planner aur owner ke kaam ke fields ek jagah hain. |
| [9](../../studio/src/portal.jsx#L9) | <code>const options = ['New','Contacted','Qualified','Negotiation','Won','Lost'];</code> | Pipeline dropdown ki allowed stages. Backend validation saath badalna. |
| [10](../../studio/src/portal.jsx#L10) | <code>const today = () =&gt; new Date(Date.now()+19800000).toISOString().slice(0,10);</code> | UTC mein IST ka offset 5.5 ghante jodkar aaj ki YYYY-MM-DD date nikalo. |
| [11](../../studio/src/portal.jsx#L11) | <code>async function api(route,data) {</code> | Apna async helper API calls ke common rules rakhta hai. |
| [12](../../studio/src/portal.jsx#L12) | <code>const token = document.querySelector('meta[name=csrf-token]')?.content;</code> | Current document mein Laravel token dekho. |
| [13](../../studio/src/portal.jsx#L13) | <code>const settings = {headers:{Accept:'application/json'}};</code> | Server ko JSON response maango, bina payload ke fetch GET karega. |
| [14](../../studio/src/portal.jsx#L14) | <code>if (data) {</code> | Body hone par write request banao. |
| [15](../../studio/src/portal.jsx#L15) | <code>settings.method='POST';</code> | HTTP method POST karo. |
| [16](../../studio/src/portal.jsx#L16) | <code>settings.headers['Content-Type']='application/json';</code> | JSON bhejne ka format declare karo. |
| [17](../../studio/src/portal.jsx#L17) | <code>if (token) settings.headers['X-CSRF-TOKEN']=token;</code> | Laravel mein CSRF proof ko header mein bhejo. |
| [18](../../studio/src/portal.jsx#L18) | <code>settings.body=JSON.stringify(data);</code> | JS object ko JSON string mein badlo. |
| [19](../../studio/src/portal.jsx#L19) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [20](../../studio/src/portal.jsx#L20) | <code>const res = await fetch('/api/'+route,settings);</code> | Same origin API ko call karo. Await response aane tak is async function ko rokta hai. |
| [21](../../studio/src/portal.jsx#L21) | <code>if (res.status===401) return {role:'guest'};</code> | 401 ko login screen ke liye guest state banao. |
| [22](../../studio/src/portal.jsx#L22) | <code>const body = await res.json();</code> | JSON response ko JS object mein padho. |
| [23](../../studio/src/portal.jsx#L23) | <code>if (!res.ok) throw Error(body.error &#124;&#124; body.message &#124;&#124; 'Unable to save.');</code> | Failed status ko message ke saath exception banao. |
| [24](../../studio/src/portal.jsx#L24) | <code>return body;</code> | Success par parsed object caller ko do. |
| [25](../../studio/src/portal.jsx#L25) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [26](../../studio/src/portal.jsx#L26) | <code>function Login() {</code> | Apna guest component, login link dikhata hai. |
| [27](../../studio/src/portal.jsx#L27) | <code>return &lt;section&gt;&lt;small&gt;Wedding desk&lt;/small&gt;&lt;h2&gt;Welcome &lt;i&gt;back&lt;/i&gt;&lt;/h2&gt;</code> | JSX mein sign-in heading render karo. |
| [28](../../studio/src/portal.jsx#L28) | <code>&lt;p&gt;Sign in before sending an enquiry to keep your wedding plans, quotes and payment summary together. For a guest enquiry, contact the studio with your reference.&lt;/p&gt;</code> | Signed-in enquiry ka fayda samjhao. |
| [29](../../studio/src/portal.jsx#L29) | <code>&lt;a className="gold" href={csrf?'/login':'/signin-with-chatgpt?return_to=/portal.html'} target="_top"&gt;{csrf?'Sign in with email':'Sign in with ChatGPT'}&lt;/a&gt;&lt;/section&gt;;</code> | Token ke hisaab se email ya ChatGPT sign-in. Return URL desk hai. |
| [30](../../studio/src/portal.jsx#L30) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [31](../../studio/src/portal.jsx#L31) | <code>// Signed amounts use whole INR. Profit comes from earned revenue, not an enquiry estimate.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [32](../../studio/src/portal.jsx#L32) | <code>function isDue(plan) {</code> | Apna follow-up helper ek boolean deta hai. |
| [33](../../studio/src/portal.jsx#L33) | <code>return !!plan.followup &amp;&amp; plan.followup&lt;=today() &amp;&amp; !['Won','Lost'].includes(plan.stage);</code> | Aaj ya overdue follow-up tabhi due hai jab won ya lost na ho. |
| [34](../../studio/src/portal.jsx#L34) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [35](../../studio/src/portal.jsx#L35) | <code>function Report({items}) {</code> | Report ko props se filtered records milte hain. |
| [36](../../studio/src/portal.jsx#L36) | <code>const totals = {};</code> | Har render mein naya totals object banao. |
| [37](../../studio/src/portal.jsx#L37) | <code>const won = items.filter(row=&gt;row.plan.stage==='Won').length;</code> | Won stage wale count karo. |
| [38](../../studio/src/portal.jsx#L38) | <code>const due = items.filter(row=&gt;isDue(row.plan)).length;</code> | Apne isDue se pending follow-ups gino. |
| [39](../../studio/src/portal.jsx#L39) | <code>for (const key of Object.keys(metrics)) totals[key]=items.reduce((n,x)=&gt;n+(x.plan[key]&#124;&#124;0),0);</code> | Object.keys se finance fields aur reduce se har field ka sum nikalo. |
| [40](../../studio/src/portal.jsx#L40) | <code>function download() {</code> | Download click par chalne wala local function. |
| [41](../../studio/src/portal.jsx#L41) | <code>const rows=items.map(x=&gt;[x.id,x.contact.date,x.plan.stage,...Object.keys(metrics).map(key=&gt;x.plan[key]&#124;&#124;0),(x.plan.recognized&#124;&#124;0)-(x.plan.expenses&#124;&#124;0)]);</code> | Reference, date, controlled stage, amounts aur profit nikalo. Contact fields CSV mein nahi jaate. |
| [42](../../studio/src/portal.jsx#L42) | <code>const csv=[['Reference','Wedding date','Stage',...Object.keys(metrics),'Profit'],...rows].map(row=&gt;row.join(',')).join('\n');</code> | Header aur data rows ko comma aur newline se jodo. Free text fields jodoge to escaping aur formula protection lagana. |
| [43](../../studio/src/portal.jsx#L43) | <code>const link=document.createElement('a');</code> | Temporary download anchor banao. |
| [44](../../studio/src/portal.jsx#L44) | <code>link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));</code> | Browser Blob ko short-lived URL do. |
| [45](../../studio/src/portal.jsx#L45) | <code>link.download='weddings.csv';</code> | Suggested filename set karo. |
| [46](../../studio/src/portal.jsx#L46) | <code>link.click();</code> | Browser ka download start karo. |
| [47](../../studio/src/portal.jsx#L47) | <code>setTimeout(()=&gt;URL.revokeObjectURL(link.href),2000);</code> | Download shuru hone ke baad URL ki memory release karo. |
| [48](../../studio/src/portal.jsx#L48) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [49](../../studio/src/portal.jsx#L49) | <code>return &lt;section&gt;&lt;aside&gt;&lt;h3&gt;Filtered totals&lt;/h3&gt;&lt;button className="textlink" onClick={download}&gt;Download CSV&lt;/button&gt;&lt;/aside&gt;</code> | Summary heading aur button ko download handler se jodo. |
| [50](../../studio/src/portal.jsx#L50) | <code>&lt;p&gt;{items.length} enquiries · {won} won · {items.length?Math.round(100*won/items.length):0}% conversion · {due} follow-ups due&lt;/p&gt;</code> | Won share nikalo. Zero results par division by zero se bacho. |
| [51](../../studio/src/portal.jsx#L51) | <code>&lt;div className="ledger"&gt;{Object.entries(metrics).map(([key,title])=&gt;&lt;p key={key}&gt;{title}&lt;strong&gt;{money(totals[key])}&lt;/strong&gt;&lt;/p&gt;)}</code> | Object.entries se har metric ki label aur formatted value dikhao. |
| [52](../../studio/src/portal.jsx#L52) | <code>&lt;p&gt;Outstanding&lt;strong&gt;{money(items.reduce((n,x)=&gt;n+Math.max(0,(x.plan.booking&#124;&#124;0)-(x.plan.paid&#124;&#124;0)+(x.plan.refunds&#124;&#124;0)),0))}&lt;/strong&gt;&lt;/p&gt;</code> | Har booking ka due zero se kam nahi hota. Refund se balance wapas badhta hai. |
| [53](../../studio/src/portal.jsx#L53) | <code>&lt;p&gt;Profit&lt;strong&gt;{money(totals.recognized-totals.expenses)}&lt;/strong&gt;&lt;/p&gt;&lt;/div&gt;&lt;/section&gt;;</code> | Profit mein earned revenue se expenses ghatte hain. |
| [54](../../studio/src/portal.jsx#L54) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [55](../../studio/src/portal.jsx#L55) | <code>function Team({team,save}) {</code> | Team component parent se list aur save callback leta hai. |
| [56](../../studio/src/portal.jsx#L56) | <code>return &lt;details&gt;&lt;summary&gt;Planner access&lt;/summary&gt;</code> | Native details se team section fold ho sakta hai. |
| [57](../../studio/src/portal.jsx#L57) | <code>&lt;p&gt;Planners can read assigned enquiries and manage schedules and internal notes. Check the sign-in email carefully before assigning.&lt;/p&gt;</code> | Owner ko assignment se pehle email check karne ko kaho. |
| [58](../../studio/src/portal.jsx#L58) | <code>{team.map(t=&gt;&lt;p key={t.email}&gt;{t.name} · {t.email} &lt;button className="textlink" onClick={()=&gt;confirm('Revoke team access?') &amp;&amp; save('team',{email:t.email,remove:true})}&gt;Revoke&lt;/button&gt;&lt;/p&gt;)}</code> | Map har person ka revoke button banata hai. Confirm ke baad team endpoint ko remove bhejo. |
| [59](../../studio/src/portal.jsx#L59) | <code>&lt;form onSubmit={e=&gt;{e.preventDefault();save('team',Object.fromEntries(new FormData(e.target)))}}&gt;</code> | Default navigation roko aur form pairs ko object banakar save karo. |
| [60](../../studio/src/portal.jsx#L60) | <code>&lt;label&gt;Planner name&lt;input name="name" required maxLength="80"/&gt;&lt;/label&gt;&lt;label&gt;Sign-in email&lt;input type="email" name="email" required/&gt;&lt;/label&gt;&lt;button className="outline"&gt;Add planner&lt;/button&gt;&lt;/form&gt;</code> | Naam aur email inputs ke name attributes backend se match hote hain. |
| [61](../../studio/src/portal.jsx#L61) | <code>&lt;/details&gt;;</code> | Team panel ka JSX khatam. |
| [62](../../studio/src/portal.jsx#L62) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [63](../../studio/src/portal.jsx#L63) | <code>function Wedding({item,role,team,save}) {</code> | Apna reusable component ek wedding ka record leta hai. |
| [64](../../studio/src/portal.jsx#L64) | <code>const {plan,contact,id,revision}=item;</code> | Destructuring se record ke chaar parts lo. |
| [65](../../studio/src/portal.jsx#L65) | <code>const owner=role==='owner';</code> | Owner flag se UI controls chunenge. |
| [66](../../studio/src/portal.jsx#L66) | <code>const fields=owner?{...metrics,proposal:'Proposal for client',invoice:'Invoice or receipt details',source:'Lead source',...work}:work;</code> | Spread se owner ke fields badhao. Team ko sirf work fields milte hain. |
| [67](../../studio/src/portal.jsx#L67) | <code>const [message,setMessage]=useState('');</code> | Ek card ka feedback doosre cards se alag React state mein rakho. |
| [68](../../studio/src/portal.jsx#L68) | <code>async function update(event) {</code> | Apna async submit handler form changes save karega. |
| [69](../../studio/src/portal.jsx#L69) | <code>event.preventDefault();</code> | Browser ko page reload karne se roko. |
| [70](../../studio/src/portal.jsx#L70) | <code>const changes=Object.fromEntries(new FormData(event.target));</code> | FormData ke name aur value pairs se object banao. |
| [71](../../studio/src/portal.jsx#L71) | <code>for (const key of Object.keys(metrics)) if (key in changes) changes[key]=Number(changes[key]);</code> | Number inputs ki strings ko JS numbers mein badlo taaki API numeric check kar sake. |
| [72](../../studio/src/portal.jsx#L72) | <code>setMessage('Saving…');</code> | Save ke dauran status batao. |
| [73](../../studio/src/portal.jsx#L73) | <code>setMessage(await save('plan',{id,revision,...changes}));</code> | ID aur revision ke saath edits bhejo. Promise complete hone par status badlo. |
| [74](../../studio/src/portal.jsx#L74) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [75](../../studio/src/portal.jsx#L75) | <code>function printRecord(e) {</code> | Apna print handler isi card ko print karta hai. |
| [76](../../studio/src/portal.jsx#L76) | <code>const paper=e.target.closest('article');</code> | Click se sabse nazdeek ka article khojo. |
| [77](../../studio/src/portal.jsx#L77) | <code>paper.classList.add('paper');</code> | Print CSS is class se selected card pehchanti hai. |
| [78](../../studio/src/portal.jsx#L78) | <code>window.print();</code> | Browser ka print dialog kholo, user Save as PDF chun sakta hai. |
| [79](../../studio/src/portal.jsx#L79) | <code>paper.classList.remove('paper');</code> | Dialog ke baad selection class hatao. |
| [80](../../studio/src/portal.jsx#L80) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [81](../../studio/src/portal.jsx#L81) | <code>return &lt;article&gt;</code> | Ek semantic wedding card shuru karo. |
| [82](../../studio/src/portal.jsx#L82) | <code>&lt;small&gt;RKSUNEX Wedding · {plan.stage}&lt;/small&gt;</code> | Brand aur current sales stage dikhao. |
| [83](../../studio/src/portal.jsx#L83) | <code>&lt;h3&gt;{contact.name} · {contact.city}&lt;/h3&gt;</code> | Client naam aur city ko React escaped text banata hai. |
| [84](../../studio/src/portal.jsx#L84) | <code>&lt;p&gt;{contact.date} · {contact.guests} guests · {contact.tier} · {contact.phone}&lt;br/&gt;{contact.note}&lt;/p&gt;</code> | Date, guest count, tier, phone aur message dikhao. |
| [85](../../studio/src/portal.jsx#L85) | <code>&lt;p&gt;Enquiry {id} · {new Date(item.created).toLocaleDateString('en-IN')}&lt;/p&gt;</code> | Reference aur milliseconds se bani readable enquiry date dikhao. |
| [86](../../studio/src/portal.jsx#L86) | <code>{plan.followup &amp;&amp; &lt;strong&gt;{isDue(plan)?'Due':'Follow up'} · {plan.followup} · {plan.assignee &#124;&#124; 'Unassigned'}&lt;/strong&gt;}</code> | Follow-up hai to due indicator, date aur assignee dikhao. |
| [87](../../studio/src/portal.jsx#L87) | <code>&lt;dl&gt;{Object.entries(client).map(([key,title])=&gt;plan[key]!=null &amp;&amp; plan[key]!=='' &amp;&amp; &lt;React.Fragment key={key}&gt;&lt;dt&gt;{title}&lt;/dt&gt;&lt;dd&gt;{metrics[key]?money(plan[key]):plan[key]}&lt;/dd&gt;&lt;/React.Fragment&gt;)}</code> | Client fields ki label-value list. Blank values chhupao aur amounts ko money se format karo. |
| [88](../../studio/src/portal.jsx#L88) | <code>{!!plan.booking &amp;&amp; &lt;&gt;&lt;dt&gt;Balance&lt;/dt&gt;&lt;dd&gt;{money(plan.booking-(plan.paid&#124;&#124;0)+(plan.refunds&#124;&#124;0))}&lt;/dd&gt;&lt;/&gt;}&lt;/dl&gt;</code> | Booking par net paid ghata kar balance dikhao. |
| [89](../../studio/src/portal.jsx#L89) | <code>{owner &amp;&amp; &lt;p&gt;Booking profit · {money((plan.recognized&#124;&#124;0)-(plan.expenses&#124;&#124;0))}&lt;/p&gt;}</code> | Sirf owner ko booking ka earned profit dikhao. |
| [90](../../studio/src/portal.jsx#L90) | <code>&lt;button className="textlink" onClick={printRecord}&gt;Print / Save PDF&lt;/button&gt;</code> | Print button apna handler chalata hai. |
| [91](../../studio/src/portal.jsx#L91) | <code>{role!=='client' &amp;&amp; &lt;details&gt;&lt;summary&gt;Manage wedding&lt;/summary&gt;&lt;form className="fields" onSubmit={update}&gt;</code> | Client ke liye management form render nahi hota. |
| [92](../../studio/src/portal.jsx#L92) | <code>{owner &amp;&amp; &lt;&gt;&lt;label&gt;Stage&lt;select name="stage" defaultValue={plan.stage}&gt;{options.map(s=&gt;&lt;option key={s}&gt;{s}&lt;/option&gt;)}&lt;/select&gt;&lt;/label&gt;</code> | Owner ko stage dropdown, default existing stage rakho. |
| [93](../../studio/src/portal.jsx#L93) | <code>&lt;label&gt;Assigned planner&lt;select name="assignee" defaultValue={plan.assignee&#124;&#124;''}&gt;&lt;option value=""&gt;Unassigned&lt;/option&gt;{team.map(t=&gt;&lt;option key={t.email} value={t.email}&gt;{t.name} · {t.email}&lt;/option&gt;)}&lt;/select&gt;&lt;/label&gt;&lt;/&gt;}</code> | Assigned email ke liye team options do. Empty option unassign karta hai. |
| [94](../../studio/src/portal.jsx#L94) | <code>{Object.entries(fields).map(([key,title])=&gt;&lt;label key={key}&gt;{title}</code> | Field map se label aur stable React key banti hai. |
| [95](../../studio/src/portal.jsx#L95) | <code>{metrics[key]?&lt;input type="number" name={key} min="0" defaultValue={plan[key]&#124;&#124;0}/&gt;:</code> | Financial amount ke liye nonnegative numeric input banao. |
| [96](../../studio/src/portal.jsx#L96) | <code>key==='followup'?&lt;input type="date" name={key} defaultValue={plan[key]}/&gt;:</code> | Follow-up ke liye date picker rakho. |
| [97](../../studio/src/portal.jsx#L97) | <code>&lt;textarea name={key} maxLength={1600} defaultValue={plan[key]&#124;&#124;''}/&gt;}&lt;/label&gt;)}</code> | Baaki text ko 1600 characters tak textarea mein lo. |
| [98](../../studio/src/portal.jsx#L98) | <code>&lt;button className="gold"&gt;Save changes&lt;/button&gt;</code> | Submit se update call hoga. |
| [99](../../studio/src/portal.jsx#L99) | <code>{owner &amp;&amp; &lt;button type="button" onClick={()=&gt;confirm('Permanently erase this enquiry and its financial data?') &amp;&amp; save('erase',{id,revision})}&gt;Delete record&lt;/button&gt;}</code> | Owner ke delete button ko explicit confirm aur revision dono chahiye. |
| [100](../../studio/src/portal.jsx#L100) | <code>&lt;/form&gt;&lt;output role="status"&gt;{message}&lt;/output&gt;&lt;/details&gt;}</code> | Accessible output screen reader ko feedback deta hai. |
| [101](../../studio/src/portal.jsx#L101) | <code>&lt;/article&gt;;</code> | Record ka JSX poora. |
| [102](../../studio/src/portal.jsx#L102) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [103](../../studio/src/portal.jsx#L103) | <code>function Desk() {</code> | Desk top-level component hai. Data aur child callbacks yahan milte hain. |
| [104](../../studio/src/portal.jsx#L104) | <code>const [data,setData]=useState(null);</code> | Null se starting load state pehchano. |
| [105](../../studio/src/portal.jsx#L105) | <code>const [message,setMessage]=useState('');</code> | Page-level feedback string rakho. |
| [106](../../studio/src/portal.jsx#L106) | <code>const [query,setQuery]=useState('');</code> | Search text ki controlled state. |
| [107](../../studio/src/portal.jsx#L107) | <code>const [period,setPeriod]=useState('');</code> | Wedding year ya month ka filter. |
| [108](../../studio/src/portal.jsx#L108) | <code>const [stage,setStage]=useState('');</code> | Pipeline ka active filter. |
| [109](../../studio/src/portal.jsx#L109) | <code>async function refresh() {setData(await api('dashboard'));}</code> | Apna refresh dashboard padhta aur state badalta hai. |
| [110](../../studio/src/portal.jsx#L110) | <code>useEffect(()=&gt;{refresh().catch(()=&gt;setMessage('Unable to connect. Please reload.'))},[]);</code> | Mount ke baad pehli load call karo. Empty dependency array render loop se bachata hai. |
| [111](../../studio/src/portal.jsx#L111) | <code>async function save(route,body) {</code> | Shared save callback ko child components bhi use karte hain. |
| [112](../../studio/src/portal.jsx#L112) | <code>try {</code> | Write aur refresh ke network errors handle karo. |
| [113](../../studio/src/portal.jsx#L113) | <code>const result=await api(route,body);</code> | Backend ko route aur body do. |
| [114](../../studio/src/portal.jsx#L114) | <code>if (!result.ok) throw Error('Sign in again.');</code> | Session expire hui to message dikhao. |
| [115](../../studio/src/portal.jsx#L115) | <code>await refresh();</code> | Fresh records lao taaki new revision aur totals reflect hon. |
| [116](../../studio/src/portal.jsx#L116) | <code>setMessage('Changes saved.');</code> | Desk status success karo. |
| [117](../../studio/src/portal.jsx#L117) | <code>return 'Saved';</code> | Child card ko feedback string do. |
| [118](../../studio/src/portal.jsx#L118) | <code>} catch(e) {setMessage(e.message);return e.message;}</code> | Failure ko desk aur caller dono tak pahunchao. |
| [119](../../studio/src/portal.jsx#L119) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [120](../../studio/src/portal.jsx#L120) | <code>if (!data) return &lt;p&gt;{message &#124;&#124; 'Loading…'}&lt;/p&gt;;</code> | Data se pehle loading ya error dikhao. |
| [121](../../studio/src/portal.jsx#L121) | <code>if (data.role==='guest') return &lt;Login/&gt;;</code> | Guest ko login panel par rok do. |
| [122](../../studio/src/portal.jsx#L122) | <code>const {role,items,team}=data;</code> | Authorised data ko teen variables mein baanto. |
| [123](../../studio/src/portal.jsx#L123) | <code>const shown=items.filter(row=&gt;row.contact.date.startsWith(period) &amp;&amp;</code> | Date ke shuruaati characters se year aur month dono search hote hain. |
| [124](../../studio/src/portal.jsx#L124) | <code>(!stage &#124;&#124; (stage==='Due'?isDue(row.plan):row.plan.stage===stage)) &amp;&amp;</code> | Due ke liye helper aur baaki stages ke liye equality check. |
| [125](../../studio/src/portal.jsx#L125) | <code>JSON.stringify(row).toLowerCase().includes(query.trim().toLowerCase()));</code> | Lowercase text search ko pehle ke filters se AND karo. |
| [126](../../studio/src/portal.jsx#L126) | <code>return &lt;&gt;&lt;aside&gt;&lt;small&gt;{role} access&lt;/small&gt;{csrf?&lt;form action="/logout" method="post"&gt;&lt;input type="hidden" name="_token" value={csrf}/&gt;&lt;button&gt;Sign out&lt;/button&gt;&lt;/form&gt;:&lt;a target="_top" href="/signout-with-chatgpt?return_to=/"&gt;Sign out&lt;/a&gt;}&lt;/aside&gt;</code> | Access label aur current login system ka logout. Laravel form hidden CSRF field bhejta hai. |
| [127](../../studio/src/portal.jsx#L127) | <code>&lt;h2&gt;{role==='client'?'My wedding':'Studio dashboard'}&lt;/h2&gt;</code> | Role ke hisaab se heading chuno. |
| [128](../../studio/src/portal.jsx#L128) | <code>&lt;output role="status"&gt;{message}&lt;/output&gt;</code> | Screen reader ke liye save status. |
| [129](../../studio/src/portal.jsx#L129) | <code>{role==='owner' &amp;&amp; &lt;Team team={team} save={save}/&gt;}</code> | Team component sirf owner ko milega. |
| [130](../../studio/src/portal.jsx#L130) | <code>{role!=='client' &amp;&amp; &lt;section className="fields"&gt;</code> | Search controls staff ko do. |
| [131](../../studio/src/portal.jsx#L131) | <code>&lt;label className="wide"&gt;Search&lt;input placeholder="Name, phone, city, lead source or planner" value={query} onChange={e=&gt;setQuery(e.target.value)}/&gt;&lt;/label&gt;</code> | Input se query update hote hi re-render hota hai. |
| [132](../../studio/src/portal.jsx#L132) | <code>&lt;label&gt;Wedding year or month&lt;input placeholder="YYYY or YYYY-MM" maxLength={7} value={period} onChange={e=&gt;setPeriod(e.target.value.trim())}/&gt;&lt;/label&gt;</code> | Period ko YYYY ya YYYY-MM prefix mein lo. |
| [133](../../studio/src/portal.jsx#L133) | <code>&lt;label&gt;Pipeline&lt;select value={stage} onChange={e=&gt;setStage(e.target.value)}&gt;&lt;option value=""&gt;All stages&lt;/option&gt;&lt;option value="Due"&gt;Follow-ups due&lt;/option&gt;{options.map(s=&gt;&lt;option key={s}&gt;{s}&lt;/option&gt;)}&lt;/select&gt;&lt;/label&gt;</code> | Select se active stage ya due filter badlo. |
| [134](../../studio/src/portal.jsx#L134) | <code>&lt;/section&gt;}</code> | Filter panel band karo. |
| [135](../../studio/src/portal.jsx#L135) | <code>{items.length===500 &amp;&amp; &lt;p&gt;Showing the latest 500 enquiries only.&lt;/p&gt;}</code> | API limit lage to totals ke scope ki warning dikhao. |
| [136](../../studio/src/portal.jsx#L136) | <code>{role==='owner' &amp;&amp; &lt;Report items={shown}/&gt;}</code> | Filtered list hi owner report ko do. |
| [137](../../studio/src/portal.jsx#L137) | <code>{!shown.length &amp;&amp; &lt;p&gt;No matching enquiries. &lt;a href="/#contact"&gt;Start a new enquiry&lt;/a&gt;&lt;/p&gt;}</code> | Khaali list mein direct enquiry link dikhao. |
| [138](../../studio/src/portal.jsx#L138) | <code>{shown.map(item=&gt;&lt;Wedding key={item.id+':'+item.revision} item={item} role={role} team={team} save={save}/&gt;)}&lt;/&gt;;</code> | ID aur revision ki key se save ke baad card recreate hoga. Fresh defaultValues milengi. |
| [139](../../studio/src/portal.jsx#L139) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [140](../../studio/src/portal.jsx#L140) | <code>createRoot(document.getElementById('portal')).render(&lt;Desk/&gt;);</code> | HTML mein portal node se React app attach karo. Yahi React ka entry point hai. |
