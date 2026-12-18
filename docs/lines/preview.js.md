# preview.js

Temporary local Node server. Isme sign-in aur persistent storage nahi chalte.

[Sab files](README.md) · [Source code](../../studio/preview.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/preview.js#L1) | <code>// Local browser QA ke liye in-memory SQLite. Real users ya identity headers yahan trust nahi hote.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/preview.js#L2) | <code>import {createServer} from 'node:http';</code> | Node HTTP listener lo. |
| [3](../../studio/preview.js#L3) | <code>import {readFileSync} from 'node:fs';</code> | SQL file padhne ke liye filesystem API. |
| [4](../../studio/preview.js#L4) | <code>import {DatabaseSync} from 'node:sqlite';</code> | Temporary database engine. |
| [5](../../studio/preview.js#L5) | <code>import './build.js';</code> | Pehle Worker bundle banao. |
| [6](../../studio/preview.js#L6) | <code>const {default:app}=await import('./dist/server/index.js');</code> | Bundle ready hone ke baad hi import karo. |
| [7](../../studio/preview.js#L7) | <code>const db = new DatabaseSync(':memory:');</code> | Process-memory database server band hone par saaf ho jaata hai. |
| [8](../../studio/preview.js#L8) | <code>db.exec(readFileSync('drizzle/0000_studio.sql','utf8'));</code> | Migration SQL se tables banao. |
| [9](../../studio/preview.js#L9) | <code>const DB = {prepare(sql) {</code> | D1 jaisa prepare interface apne adapter mein do. |
| [10](../../studio/preview.js#L10) | <code>const stmt = db.prepare(sql);</code> | Parameterized statement compile karo. |
| [11](../../studio/preview.js#L11) | <code>let args=[];</code> | Har call ki bind values alag rakho. |
| [12](../../studio/preview.js#L12) | <code>return {</code> | Statement methods ka object return karo. |
| [13](../../studio/preview.js#L13) | <code>bind(...values) { args=values; return this; },</code> | Parameters save karke chaining allow karo. |
| [14](../../studio/preview.js#L14) | <code>run:()=&gt;({meta:stmt.run(...args)}),</code> | Write result ko meta mein wrap karo. |
| [15](../../studio/preview.js#L15) | <code>all:()=&gt;({results:stmt.all(...args)}),</code> | Read list results mein do. |
| [16](../../studio/preview.js#L16) | <code>first:()=&gt;stmt.get(...args)</code> | Pehli matching row do. |
| [17](../../studio/preview.js#L17) | <code>};</code> | Object ya function expression ko yahin khatam karte hain. |
| [18](../../studio/preview.js#L18) | <code>}};</code> | Adapter ka method aur object khatam. |
| [19](../../studio/preview.js#L19) | <code>const option = (flag,fallback) =&gt; process.argv.includes(flag)?process.argv[process.argv.indexOf(flag)+1]:fallback;</code> | CLI flag se port ya host lo, missing ho to fallback. |
| [20](../../studio/preview.js#L20) | <code>createServer(async (req,res)=&gt;{</code> | Har HTTP request ke liye async handler. |
| [21](../../studio/preview.js#L21) | <code>const pieces=[];</code> | Body chunks ka array. |
| [22](../../studio/preview.js#L22) | <code>for await (const piece of req) pieces.push(piece);</code> | Async stream se bytes lo. |
| [23](../../studio/preview.js#L23) | <code>const url = new URL(req.url,'http://'+req.headers.host);</code> | Host aur path ko URL mein jodo. |
| [24](../../studio/preview.js#L24) | <code>const headers = new Headers({'Content-Type':req.headers['content-type']&#124;&#124;'','Origin':req.headers.origin&#124;&#124;''});</code> | Sirf content type aur origin forward karo. Local login impersonation mat do. |
| [25](../../studio/preview.js#L25) | <code>const request = new Request(url,{method:req.method,headers,body:pieces.length?Buffer.concat(pieces):undefined});</code> | Node message se Fetch API Request banao. |
| [26](../../studio/preview.js#L26) | <code>const response = await app.fetch(request,{DB});</code> | Worker ko temporary binding ke saath chalao. |
| [27](../../studio/preview.js#L27) | <code>res.writeHead(response.status,Object.fromEntries(response.headers));</code> | Returned status aur headers client ko do. |
| [28](../../studio/preview.js#L28) | <code>res.end(Buffer.from(await response.arrayBuffer()));</code> | Image aur text dono ke bytes return karo. |
| [29](../../studio/preview.js#L29) | <code>}).listen(+option('--port',4173),option('--host','127.0.0.1'));</code> | Default loopback port 4173. Sirf local test mein chalao. |
