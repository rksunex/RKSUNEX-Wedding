# worker.js

Live server ke trusted identity headers sirf Sites platform ke peeche use karein.

[Sab files](README.md) · [Source code](../../studio/server/worker.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/server/worker.js#L1) | <code>// Worker ka public entry point. Sites sign-in verify karke identity headers set karta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/server/worker.js#L2) | <code>const reply = (data,status=200) =&gt; Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});</code> | Apna JSON helper status set karta hai aur private data caching rokta hai. |
| [3](../../studio/server/worker.js#L3) | <code>const error = (message,status=400) =&gt; reply({error:message},status);</code> | Apna error helper ek consistent message field deta hai. |
| [4](../../studio/server/worker.js#L4) | <code>const isText = (value,max) =&gt; typeof value==='string' &amp;&amp; value.trim().length&gt;0 &amp;&amp; value.length&lt;=max;</code> | Text type, blank value aur length limit check karo. |
| [5](../../studio/server/worker.js#L5) | <code>const inRange = (value,limit) =&gt; Number.isSafeInteger(value) &amp;&amp; value&gt;=0 &amp;&amp; value&lt;=limit;</code> | Integer safe range mein aur nonnegative hai ya nahi dekho. |
| [6](../../studio/server/worker.js#L6) | <code>const validDate = d =&gt; /^\d{4}-\d\d-\d\d$/.test(d) &amp;&amp; Number.isFinite(Date.parse(d)) &amp;&amp; new Date(d).toISOString().startsWith(d);</code> | YYYY-MM-DD format, parsing aur round-trip se 30 February jaisi dates roko. |
| [7](../../studio/server/worker.js#L7) | <code>const stages = ['New','Contacted','Qualified','Negotiation','Won','Lost'];</code> | Allowed CRM stages ek jagah rakho. |
| [8](../../studio/server/worker.js#L8) | <code>// Explicit field lists keep client, team and owner views separate.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [9](../../studio/server/worker.js#L9) | <code>const shared = ['stage','quote','booking','paid','refunds','schedule','coordinator','proposal','invoice'];</code> | Client ko dikhne wali fields. |
| [10](../../studio/server/worker.js#L10) | <code>const internal = ['assignee','followup','notes','tasks','vendors','source'];</code> | Staff tak limited plan fields. |
| [11](../../studio/server/worker.js#L11) | <code>const financial = ['expenses','recognized'];</code> | Owner ke liye expense aur recognized amount. |
| [12](../../studio/server/worker.js#L12) | <code>function present(record,role) {</code> | Apna serializer role ke hisaab se data filter karega. |
| [13](../../studio/server/worker.js#L13) | <code>const plan = JSON.parse(record.plan);</code> | DB ka JSON string JS object mein padho. |
| [14](../../studio/server/worker.js#L14) | <code>const keys = role==='owner' ? [...shared,...internal,...financial] : role==='team' ? [...shared,...internal] : shared;</code> | Role ke hisaab se field allowlist choose karo. |
| [15](../../studio/server/worker.js#L15) | <code>const visible = Object.fromEntries(keys.map(k=&gt;[k,plan[k]]));</code> | Sirf in keys se naya object banao. |
| [16](../../studio/server/worker.js#L16) | <code>return {id:record.id,created:record.created,revision:record.revision,contact:JSON.parse(record.contact),plan:visible};</code> | Contact aur filtered plan return karo. Fingerprint aur visitor ID bahar mat bhejo. |
| [17](../../studio/server/worker.js#L17) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [18](../../studio/server/worker.js#L18) | <code>// Anonymous lead creation. Network fingerprint rotates daily, raw IP database mein nahi jaata.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [19](../../studio/server/worker.js#L19) | <code>async function submit(db,data,request,user) {</code> | Apna async handler guest aur signed-in dono ki enquiries lega. |
| [20](../../studio/server/worker.js#L20) | <code>const {name,phone,city,date,guests,tier,note,consent,fax} = data;</code> | Expected fields destructure karo. |
| [21](../../studio/server/worker.js#L21) | <code>const today = new Date(Date.now()+19800000).toISOString().slice(0,10);</code> | IST mein aaj ki date nikalo. |
| [22](../../studio/server/worker.js#L22) | <code>if (!isText(name,80) &#124;&#124; !isText(city,90) &#124;&#124; !isText(phone,24) &#124;&#124; !/^\+?\d{8,15}$/.test(phone.replace(/[ ()-]/g,''))) return error('Check name, location and phone (8–15 digits).');</code> | Name, venue aur formatted phone ko trim aur validate karo. |
| [23](../../studio/server/worker.js#L23) | <code>if (!isText(date,10) &#124;&#124; !validDate(date) &#124;&#124; date&lt;today &#124;&#124; !Number(guests) &#124;&#124; !inRange(Number(guests),5000)) return error('Choose a valid future date and 1–5000 guests.');</code> | Date aur integer guests ki range check karo. |
| [24](../../studio/server/worker.js#L24) | <code>if (!['Intimate','Signature','Royal','Bespoke'].includes(tier) &#124;&#124; typeof note!=='string' &#124;&#124; note.length&gt;700 &#124;&#124; consent!=='on' &#124;&#124; fax) return error('Please check your planning service and consent.');</code> | Tier, note ki limit, checkbox aur hidden bot trap verify karo. |
| [25](../../studio/server/worker.js#L25) | <code>const id = crypto.randomUUID();</code> | Crypto API se unique reference lo. |
| [26](../../studio/server/worker.js#L26) | <code>const now = Date.now();</code> | Save time milliseconds mein lo. |
| [27](../../studio/server/worker.js#L27) | <code>const source = request.headers.get('cf-connecting-ip') &#124;&#124; user &#124;&#124; phone;</code> | Rate limit ke liye network address ya fallback identifier lo. |
| [28](../../studio/server/worker.js#L28) | <code>const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(today+source));</code> | Date aur identifier ka SHA-256 digest banao. Ye pseudonymous hai. |
| [29](../../studio/server/worker.js#L29) | <code>const fingerprint = Array.from(new Uint8Array(digest)).join('-');</code> | Digest bytes ko comparable text mein badlo. |
| [30](../../studio/server/worker.js#L30) | <code>const contact = JSON.stringify({name,phone,city,date,guests:Number(guests),tier,note,consent:true});</code> | Explicit fields se contact JSON banao. |
| [31](../../studio/server/worker.js#L31) | <code>const initial = JSON.stringify({stage:'New',source:'Website',followup:new Date(now+106200000).toISOString().slice(0,10)});</code> | Initial stage aur source ke saath kal ki IST date set karo. |
| [32](../../studio/server/worker.js#L32) | <code>const saved = await db.prepare('INSERT INTO weddings SELECT ?,?,?,?,?,?,0 WHERE (SELECT COUNT(*) FROM weddings WHERE fingerprint=? AND created&gt;?) &lt; 5')</code> | Ek SQL statement mein recent count check karke insert karo. |
| [33](../../studio/server/worker.js#L33) | <code>.bind(id,user,fingerprint,now,contact,initial,fingerprint,now-600000).run();</code> | Question marks ke liye values bind karo. 600000 ms das minute hain. |
| [34](../../studio/server/worker.js#L34) | <code>return saved.meta.changes ? reply({id},201) : error('Please wait ten minutes before trying again.',429);</code> | Insert hua to 201 aur reference do, limit poori ho to 429. |
| [35](../../studio/server/worker.js#L35) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [36](../../studio/server/worker.js#L36) | <code>async function api(request,env,path) {</code> | Apna API router current request aur runtime config leta hai. |
| [37](../../studio/server/worker.js#L37) | <code>const db = env.DB;</code> | D1 binding local db variable se access hoti hai. |
| [38](../../studio/server/worker.js#L38) | <code>const user = request.headers.get('oai-authenticated-user-id');</code> | Trusted platform user ID padho. |
| [39](../../studio/server/worker.js#L39) | <code>const email = (request.headers.get('oai-authenticated-user-email')&#124;&#124;'').trim().toLowerCase();</code> | Platform ka email trim aur lowercase karo. |
| [40](../../studio/server/worker.js#L40) | <code>const writing = request.method==='POST';</code> | Write request ke liye POST check karo. |
| [41](../../studio/server/worker.js#L41) | <code>let data;</code> | Body variable branch ke baad bhi chahiye. |
| [42](../../studio/server/worker.js#L42) | <code>if (writing) {</code> | Sirf write ke liye body padho. |
| [43](../../studio/server/worker.js#L43) | <code>if (request.headers.get('Origin')!==new URL(request.url).origin &#124;&#124; !request.headers.get('Content-Type')?.startsWith('application/json')) return error('Invalid request origin or format.',403);</code> | Same origin aur JSON format maango taaki bahar ke form posts na chalein. |
| [44](../../studio/server/worker.js#L44) | <code>const raw = await request.text();</code> | Body string padho. |
| [45](../../studio/server/worker.js#L45) | <code>if (raw.length&gt;32000) return error('Form too long.',413);</code> | Badi request ko 413 do. |
| [46](../../studio/server/worker.js#L46) | <code>try { data = JSON.parse(raw); } catch { return error('Invalid JSON.'); }</code> | Malformed JSON ko 400 do. |
| [47](../../studio/server/worker.js#L47) | <code>if (!data &#124;&#124; typeof data!=='object') return error('Missing data.');</code> | Null ya primitive reject karo. |
| [48](../../studio/server/worker.js#L48) | <code>if (path==='/api/enquiry') return submit(db,data,request,user);</code> | Public create endpoint ko sign-in se pehle allow karo. |
| [49](../../studio/server/worker.js#L49) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [50](../../studio/server/worker.js#L50) | <code>if (!user) return error('Please sign in.',401);</code> | Baaki data ke liye verified ID maango. |
| [51](../../studio/server/worker.js#L51) | <code>const owner = !!email &amp;&amp; email===env.OWNER_EMAIL;</code> | Runtime owner secret aur authenticated email match karo. |
| [52](../../studio/server/worker.js#L52) | <code>const member = !owner &amp;&amp; email &amp;&amp; await db.prepare('SELECT name FROM team WHERE email=?').bind(email).first();</code> | Owner na ho to email se team membership dekho. |
| [53](../../studio/server/worker.js#L53) | <code>const role = owner ? 'owner' : member ? 'team' : 'client';</code> | Precedence owner, team, phir client hai. |
| [54](../../studio/server/worker.js#L54) | <code>const scope = owner ? '1=1' : member ? "json_extract(plan,'$.assignee')=?" : 'visitor=?';</code> | Role se fixed SQL predicate choose karo. User text SQL fragment nahi banta. |
| [55](../../studio/server/worker.js#L55) | <code>const params = owner ? [] : [member ? email : user];</code> | Role ke liye required bind values rakho. |
| [56](../../studio/server/worker.js#L56) | <code>if (path==='/api/dashboard' &amp;&amp; request.method==='GET') {</code> | Read-only dashboard route. |
| [57](../../studio/server/worker.js#L57) | <code>const query = db.prepare('SELECT * FROM weddings WHERE '+scope+' ORDER BY created DESC LIMIT 500');</code> | Scoped query mein newest 500 limit rakho. |
| [58](../../studio/server/worker.js#L58) | <code>const records = await (owner ? query : query.bind(...params)).all();</code> | Owner ke liye placeholders nahi hain, baaki roles ke liye parameters bind karo. |
| [59](../../studio/server/worker.js#L59) | <code>const team = owner ? (await db.prepare('SELECT * FROM team ORDER BY name').all()).results : [];</code> | Team directory sirf owner padhe. |
| [60](../../studio/server/worker.js#L60) | <code>return reply({role,team,items:records.results.map(record=&gt;present(record,role))});</code> | Har returned row par present lagao. |
| [61](../../studio/server/worker.js#L61) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [62](../../studio/server/worker.js#L62) | <code>if (!writing &#124;&#124; role==='client') return error('Not authorised.',403);</code> | Client writes aur unknown read operations block karo. |
| [63](../../studio/server/worker.js#L63) | <code>if (path==='/api/team' &amp;&amp; owner) {</code> | Sirf owner team badal sakta hai. |
| [64](../../studio/server/worker.js#L64) | <code>if (!isText(data.email,180) &#124;&#124; !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) &#124;&#124; data.email.toLowerCase()===email) return error('Check team email.');</code> | Email format aur owner self-assignment check karo. |
| [65](../../studio/server/worker.js#L65) | <code>if (data.remove===true) await db.prepare('DELETE FROM team WHERE email=?').bind(data.email.toLowerCase()).run();</code> | Revoke team membership hataata hai. |
| [66](../../studio/server/worker.js#L66) | <code>else if (isText(data.name,80)) await db.prepare("INSERT OR REPLACE INTO team VALUES (?,'team',?)").bind(data.email.toLowerCase(),data.name).run();</code> | Valid naam ho to lowercase email par membership insert ya replace karo. |
| [67](../../studio/server/worker.js#L67) | <code>else return error('Name required.');</code> | Bina naam ke add reject karo. |
| [68](../../studio/server/worker.js#L68) | <code>return reply({ok:true});</code> | Team operation confirm karo. |
| [69](../../studio/server/worker.js#L69) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [70](../../studio/server/worker.js#L70) | <code>if (!isText(data.id,40) &#124;&#124; !inRange(data.revision,1e9)) return error('Invalid reference.');</code> | Record key aur revision ka shape check karo. |
| [71](../../studio/server/worker.js#L71) | <code>const previous = await db.prepare('SELECT * FROM weddings WHERE id=? AND '+scope).bind(data.id,...params).first();</code> | ID aur role dono conditions laga kar purana record dhoondo. |
| [72](../../studio/server/worker.js#L72) | <code>if (!previous) return error('Record unavailable.',404);</code> | Missing aur inaccessible record ke liye ek hi response do. |
| [73](../../studio/server/worker.js#L73) | <code>if (owner &amp;&amp; path==='/api/erase') {</code> | Erase sirf owner ka operation hai. |
| [74](../../studio/server/worker.js#L74) | <code>const deleted = await db.prepare('DELETE FROM weddings WHERE id=? AND revision=?').bind(data.id,data.revision).run();</code> | Version match hone par hi row hatao. |
| [75](../../studio/server/worker.js#L75) | <code>return deleted.meta.changes ? reply({ok:true}) : error('Reload before deleting.',409);</code> | Zero changes par stale delete conflict do. |
| [76](../../studio/server/worker.js#L76) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [77](../../studio/server/worker.js#L77) | <code>if (path!=='/api/plan') return error('Action unavailable.',404);</code> | Is point par sirf plan update bacha hai. |
| [78](../../studio/server/worker.js#L78) | <code>const plan = JSON.parse(previous.plan);</code> | Purana plan parse karo. |
| [79](../../studio/server/worker.js#L79) | <code>const allowed = owner ? [...internal,...shared,...financial] : ['notes','followup','tasks','vendors','schedule','coordinator'];</code> | Owner aur planner ke write permissions alag hain. |
| [80](../../studio/server/worker.js#L80) | <code>for (const key of allowed) {</code> | Request ki jagah allowlist par loop karo. |
| [81](../../studio/server/worker.js#L81) | <code>const value = data[key];</code> | Is field ka incoming value lo. |
| [82](../../studio/server/worker.js#L82) | <code>if (value===undefined) continue;</code> | Omitted field ko unchanged rakho. |
| [83](../../studio/server/worker.js#L83) | <code>if (['quote','booking','paid','refunds',...financial].includes(key)) {</code> | Amounts aur text ko alag validate karo. |
| [84](../../studio/server/worker.js#L84) | <code>if (!inRange(value,1000000000)) return error('Use whole rupees between 0 and 100 crore.');</code> | Rupees integer aur limit ke andar hone chahiye. |
| [85](../../studio/server/worker.js#L85) | <code>} else if (typeof value!=='string' &#124;&#124; value.length&gt;1600) return error('Invalid or long text.');</code> | Text type aur maximum length dekho. |
| [86](../../studio/server/worker.js#L86) | <code>if (key==='stage' &amp;&amp; !stages.includes(value)) return error('Unknown stage.');</code> | Unknown sales stage reject karo. |
| [87](../../studio/server/worker.js#L87) | <code>if (key==='followup' &amp;&amp; value &amp;&amp; !validDate(value)) return error('Invalid date.');</code> | Follow-up ho to real date maango. |
| [88](../../studio/server/worker.js#L88) | <code>if (key==='assignee' &amp;&amp; value &amp;&amp; !(await db.prepare('SELECT name FROM team WHERE email=?').bind(value).first())) return error('Choose a registered planner.');</code> | Planner existing team member hi hona chahiye. |
| [89](../../studio/server/worker.js#L89) | <code>plan[key]=value;</code> | Validated value purane plan mein milao. |
| [90](../../studio/server/worker.js#L90) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [91](../../studio/server/worker.js#L91) | <code>if ((plan.refunds&#124;&#124;0)&gt;(plan.paid&#124;&#124;0) &#124;&#124; (plan.recognized&#124;&#124;0)&gt;(plan.booking&#124;&#124;0)) return error('Check refunds against receipts and revenue against booking.');</code> | Refund aur earned revenue ke business bounds enforce karo. |
| [92](../../studio/server/worker.js#L92) | <code>const updated = await db.prepare('UPDATE weddings SET plan=?,revision=revision+1 WHERE id=? AND revision=?').bind(JSON.stringify(plan),data.id,data.revision).run();</code> | Revision match hone par JSON save aur version increment ek operation mein karo. |
| [93](../../studio/server/worker.js#L93) | <code>return updated.meta.changes ? reply({ok:true}) : error('Record changed. Refresh before editing.',409);</code> | Doosre editor ne pehle save kiya ho to 409 bhejo. |
| [94](../../studio/server/worker.js#L94) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [95](../../studio/server/worker.js#L95) | <code>export default {</code> | Hosting runtime ka module export. |
| [96](../../studio/server/worker.js#L96) | <code>async fetch(request,env) {</code> | Runtime incoming requests ke liye ye method chalata hai. |
| [97](../../studio/server/worker.js#L97) | <code>const path = new URL(request.url).pathname;</code> | URL mein se query ke bina path lo. |
| [98](../../studio/server/worker.js#L98) | <code>if (path.startsWith('/api/')) {</code> | API aur assets ke routes alag karo. |
| [99](../../studio/server/worker.js#L99) | <code>try { return await api(request,env,path); } catch { return error('Service temporarily unavailable.',503); }</code> | Unexpected server error mein internal details chhupao. |
| [100](../../studio/server/worker.js#L100) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [101](../../studio/server/worker.js#L101) | <code>const item = assets[path==='/'?'/index.html':path];</code> | Build ki asset dictionary se file lo. Root ko homepage par map karo. |
| [102](../../studio/server/worker.js#L102) | <code>if (!item &#124;&#124; !Array.isArray(item)) return new Response('Not found',{status:404});</code> | Unknown file par 404 bhejo. |
| [103](../../studio/server/worker.js#L103) | <code>const [mime,bytes] = item;</code> | MIME type aur base64 content alag karo. |
| [104](../../studio/server/worker.js#L104) | <code>return new Response(Uint8Array.from(atob(bytes),char=&gt;char.charCodeAt(0)),{headers:{</code> | Base64 ko binary response mein badlo. |
| [105](../../studio/server/worker.js#L105) | <code>'Content-Type':mime, 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'same-origin',</code> | Sahi file type batao aur content sniffing ko roko. |
| [106](../../studio/server/worker.js#L106) | <code>'Cache-Control':path.startsWith('/art/')?'public,max-age=86400':'no-cache',</code> | Art ko ek din cache karne do, code ko revalidate karao. |
| [107](../../studio/server/worker.js#L107) | <code>'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'"</code> | Content Security Policy scripts aur form submits ko same origin tak rakhti hai. |
| [108](../../studio/server/worker.js#L108) | <code>}});</code> | Response headers aur constructor call poore karo. |
| [109](../../studio/server/worker.js#L109) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [110](../../studio/server/worker.js#L110) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
