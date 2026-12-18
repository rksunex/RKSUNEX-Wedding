# tests.js

Fake accounts ki help se repeatable API regression checks.

[Sab files](README.md) · [Source code](../../studio/tests.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/tests.js#L1) | <code>// In-memory test database aur test identities. Customer data ka use nahi hota.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/tests.js#L2) | <code>import {test} from 'node:test';</code> | Node ka test runner. |
| [3](../../studio/tests.js#L3) | <code>import assert from 'node:assert/strict';</code> | Strict assertion library. |
| [4](../../studio/tests.js#L4) | <code>import {readFileSync} from 'node:fs';</code> | Local SQL aur assets padhne ka helper. |
| [5](../../studio/tests.js#L5) | <code>import {DatabaseSync} from 'node:sqlite';</code> | Node ka temporary SQLite engine. |
| [6](../../studio/tests.js#L6) | <code>import './build.js';</code> | Pehle naya build karo. |
| [7](../../studio/tests.js#L7) | <code>const {default:site}=await import('./dist/server/index.js');</code> | Nayi Worker file import karo. |
| [8](../../studio/tests.js#L8) | <code>const db = new DatabaseSync(':memory:');</code> | In-memory DB ko production se alag rakho. |
| [9](../../studio/tests.js#L9) | <code>db.exec(readFileSync('drizzle/0000_studio.sql','utf8'));</code> | Real migration ko test DB mein chalao. |
| [10](../../studio/tests.js#L10) | <code>const DB={prepare(sql) {</code> | D1 prepare adapter shuru. |
| [11](../../studio/tests.js#L11) | <code>const stmt = db.prepare(sql);</code> | SQL pehle compile karo. |
| [12](../../studio/tests.js#L12) | <code>let args=[];</code> | Is query ke bind parameters. |
| [13](../../studio/tests.js#L13) | <code>return {bind(...values){args=values;return this;},all:()=&gt;({results:stmt.all(...args)}),first:()=&gt;stmt.get(...args),run:()=&gt;({meta:stmt.run(...args)})};</code> | D1 jaise bind, all, first aur run operations map karo. |
| [14](../../studio/tests.js#L14) | <code>}};</code> | Adapter close karo. |
| [15](../../studio/tests.js#L15) | <code>async function call(user,path,data,status=200,origin='https://test.invalid') {</code> | Apna request helper input aur expected status leta hai. |
| [16](../../studio/tests.js#L16) | <code>const headers={'Origin':origin,'Content-Type':'application/json'};</code> | Default test headers set karo. |
| [17](../../studio/tests.js#L17) | <code>if(user) {</code> | Signed-in test case mein identity simulate karo. |
| [18](../../studio/tests.js#L18) | <code>headers['oai-authenticated-user-id']=user;</code> | Fake stable ID do. |
| [19](../../studio/tests.js#L19) | <code>headers['oai-authenticated-user-email']=user+'@example.com';</code> | Fake email se role simulate karo. |
| [20](../../studio/tests.js#L20) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [21](../../studio/tests.js#L21) | <code>const req=new Request('https://test.invalid/api/'+path,{headers,method:data?'POST':'GET',body:JSON.stringify(data)});</code> | Body ki presence se GET ya POST choose karo. |
| [22](../../studio/tests.js#L22) | <code>const res=await site.fetch(req,{DB,OWNER_EMAIL:'owner@example.com'});</code> | Worker ko simulated DB aur test owner do. |
| [23](../../studio/tests.js#L23) | <code>assert.equal(res.status,status,path);</code> | Response code expected code se milao. |
| [24](../../studio/tests.js#L24) | <code>return res.json();</code> | Agli assertion ke liye response parse karo. |
| [25](../../studio/tests.js#L25) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [26](../../studio/tests.js#L26) | <code>test('Save, isolate clients, assign staff, protect finance, detect stale writes and erase',async()=&gt;{</code> | End-to-end Worker behaviour ka test case. |
| [27](../../studio/tests.js#L27) | <code>const form={name:'Test',phone:'9876543210',city:'Indore',date:'2031-12-01',tier:'Royal',guests:200,consent:'on',note:''};</code> | Fictional enquiry fixture. Date future mein rakho. |
| [28](../../studio/tests.js#L28) | <code>await call(null,'dashboard',undefined,401);</code> | Anonymous dashboard 401. |
| [29](../../studio/tests.js#L29) | <code>await call(null,'enquiry',form,403,'https://other.invalid');</code> | Cross-site submit 403. |
| [30](../../studio/tests.js#L30) | <code>await call(null,'enquiry',{...form,phone:'123'},400);</code> | Short phone reject. |
| [31](../../studio/tests.js#L31) | <code>await call(null,'enquiry',{...form,date:'2031-02-30'},400);</code> | Invalid calendar date reject. |
| [32](../../studio/tests.js#L32) | <code>await call(null,'enquiry',{...form,consent:''},400);</code> | Missing consent reject. |
| [33](../../studio/tests.js#L33) | <code>const {id}=await call('one','enquiry',form,201);</code> | Valid create se ID milni chahiye. |
| [34](../../studio/tests.js#L34) | <code>assert.equal((await call('two','dashboard')).items.length,0);</code> | Doosre client ki list empty honi chahiye. |
| [35](../../studio/tests.js#L35) | <code>const change={id,revision:0,assignee:'planner@example.com',quote:72000,paid:9000,refunds:700,notes:'private',stage:'Qualified'};</code> | Initial version ka proposed plan banao. |
| [36](../../studio/tests.js#L36) | <code>await call('one','plan',change,403);</code> | Client write ko 403. |
| [37](../../studio/tests.js#L37) | <code>await call('owner','plan',change,400);</code> | Unregistered planner reject. |
| [38](../../studio/tests.js#L38) | <code>await call('owner','team',{name:'Planner',email:'planner@example.com'});</code> | Owner planner register kar sakta hai. |
| [39](../../studio/tests.js#L39) | <code>assert.equal((await call('planner','dashboard')).items.length,0);</code> | Assignment se pehle planner ke paas zero records. |
| [40](../../studio/tests.js#L40) | <code>await call('owner','plan',{...change,refunds:9500},400);</code> | Paid se bada refund reject. |
| [41](../../studio/tests.js#L41) | <code>await call('owner','plan',change);</code> | Valid amount aur assignment accept. |
| [42](../../studio/tests.js#L42) | <code>await call('owner','plan',change,409);</code> | Purani revision reuse par conflict. |
| [43](../../studio/tests.js#L43) | <code>await call('planner','plan',{id,revision:1,quote:0,tasks:'Meet family',schedule:'Evening'});</code> | Planner schedule aur restricted quote dono bhejta hai. |
| [44](../../studio/tests.js#L44) | <code>const plan=(await call('one','dashboard')).items[0].plan;</code> | Original client ka returned plan padho. |
| [45](../../studio/tests.js#L45) | <code>assert.equal(plan.quote,72000);</code> | Restricted quote overwrite nahi hua. |
| [46](../../studio/tests.js#L46) | <code>assert.equal(plan.refunds,700);</code> | Valid refund correctly store hua. |
| [47](../../studio/tests.js#L47) | <code>assert.equal(plan.notes,undefined);</code> | Internal notes client se hidden hain. |
| [48](../../studio/tests.js#L48) | <code>assert.equal(plan.schedule,'Evening');</code> | Shared schedule visible hai. |
| [49](../../studio/tests.js#L49) | <code>await call('owner','team',{email:'planner@example.com',remove:true});</code> | Membership revoke karo. |
| [50](../../studio/tests.js#L50) | <code>assert.equal((await call('planner','dashboard')).role,'client');</code> | Revoked user ki role downgrade check karo. |
| [51](../../studio/tests.js#L51) | <code>await call('owner','erase',{id,revision:2});</code> | Owner latest version ko erase kar sakta hai. |
| [52](../../studio/tests.js#L52) | <code>assert.equal((await call('one','dashboard')).items.length,0);</code> | Deletion ke baad client ki list khaali. |
| [53](../../studio/tests.js#L53) | <code>for(let i=0;i&lt;5;i++) await call(null,'enquiry',form,201);</code> | Guest ke pehle paanch attempts allow. |
| [54](../../studio/tests.js#L54) | <code>await call(null,'enquiry',form,429);</code> | Chhathi request rate limited. |
| [55](../../studio/tests.js#L55) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [56](../../studio/tests.js#L56) | <code>test('Public assets are served and match disk',async()=&gt;{</code> | Doosra test asset integrity check karta hai. |
| [57](../../studio/tests.js#L57) | <code>for(const path of ['index.html','portal.html','config.js','wedding.js','motion.js','portal.js','art/vows.webp','royal.css']) {</code> | Important HTML, JS, image aur CSS URLs test karo. |
| [58](../../studio/tests.js#L58) | <code>const result=await site.fetch(new Request('https://test.invalid/'+path),{DB});</code> | Har asset ka response Worker se lo. |
| [59](../../studio/tests.js#L59) | <code>assert.deepEqual(Buffer.from(await result.arrayBuffer()),readFileSync('public/'+path));</code> | Local bytes aur returned bytes equal hone chahiye. |
| [60](../../studio/tests.js#L60) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [61](../../studio/tests.js#L61) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
