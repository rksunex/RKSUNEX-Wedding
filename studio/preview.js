// Local browser QA ke liye in-memory SQLite. Real users ya identity headers yahan trust nahi hote.
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import './build.js';
const {default:app}=await import('./dist/server/index.js');
const db = new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_studio.sql','utf8'));
const DB = {prepare(sql) {
    const stmt = db.prepare(sql);
    let args=[];
    return {
        bind(...values) { args=values; return this; },
        run:()=>({meta:stmt.run(...args)}),
        all:()=>({results:stmt.all(...args)}),
        first:()=>stmt.get(...args)
    };
}};
const option = (flag,fallback) => process.argv.includes(flag)?process.argv[process.argv.indexOf(flag)+1]:fallback;
createServer(async (req,res)=>{
    const pieces=[];
    for await (const piece of req) pieces.push(piece);
    const url = new URL(req.url,'http://'+req.headers.host);
    const headers = new Headers({'Content-Type':req.headers['content-type']||'','Origin':req.headers.origin||''});
    const request = new Request(url,{method:req.method,headers,body:pieces.length?Buffer.concat(pieces):undefined});
    const response = await app.fetch(request,{DB});
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
}).listen(+option('--port',4173),option('--host','127.0.0.1'));
