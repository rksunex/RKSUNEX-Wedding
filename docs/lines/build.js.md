# build.js

Hosted server ke assets pack karna.

[Sab files](README.md) · [Source code](../../studio/build.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/build.js#L1) | <code>// Node se public files ko ek portable Worker ES module mein pack karte hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/build.js#L2) | <code>import {existsSync,mkdirSync,cpSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';</code> | Node file system APIs lo. |
| [3](../../studio/build.js#L3) | <code>import {extname} from 'node:path';</code> | Extension se MIME type choose karenge. |
| [4](../../studio/build.js#L4) | <code>const types = {'.js':'text/javascript;charset=utf-8','.html':'text/html;charset=utf-8','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.woff':'font/woff','.txt':'text/plain'};</code> | Browser ko serve karne layak extensions aur content types. |
| [5](../../studio/build.js#L5) | <code>const files = {};</code> | Asset lookup dictionary. |
| [6](../../studio/build.js#L6) | <code>for (const name of readdirSync('public',{recursive:true})) {</code> | Public directory ke nested files bhi padho. |
| [7](../../studio/build.js#L7) | <code>const mime = types[extname(name)];</code> | Extension ka media type lo. |
| [8](../../studio/build.js#L8) | <code>if (mime) files['/'+name.replaceAll('\\','/')] = [mime,readFileSync('public/'+name,'base64')];</code> | Known assets base64 mein rakho aur Windows separators normalize karo. |
| [9](../../studio/build.js#L9) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [10](../../studio/build.js#L10) | <code>mkdirSync('dist/server',{recursive:true});</code> | Output directory banao. |
| [11](../../studio/build.js#L11) | <code>if (existsSync('.openai')) cpSync('.openai','dist/.openai',{recursive:true});</code> | Platform metadata available ho to copy karo. |
| [12](../../studio/build.js#L12) | <code>cpSync('drizzle','dist/drizzle',{recursive:true});</code> | Database migration package mein rakho. |
| [13](../../studio/build.js#L13) | <code>const worker = readFileSync('server/worker.js','utf8');</code> | API worker ka readable code padho. |
| [14](../../studio/build.js#L14) | <code>writeFileSync('dist/server/index.js','const assets='+JSON.stringify(files)+';\n'+worker);</code> | Worker source ke pehle assets dictionary declare karke deployable module likho. |
