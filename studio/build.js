// Node se public files ko ek portable Worker ES module mein pack karte hain.
import {existsSync,mkdirSync,cpSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {extname} from 'node:path';
const types = {'.js':'text/javascript;charset=utf-8','.html':'text/html;charset=utf-8','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.woff':'font/woff','.txt':'text/plain'};
const files = {};
for (const name of readdirSync('public',{recursive:true})) {
    const mime = types[extname(name)];
    if (mime) files['/'+name.replaceAll('\\','/')] = [mime,readFileSync('public/'+name,'base64')];
}
mkdirSync('dist/server',{recursive:true});
if (existsSync('.openai')) cpSync('.openai','dist/.openai',{recursive:true});
cpSync('drizzle','dist/drizzle',{recursive:true});
const worker = readFileSync('server/worker.js','utf8');
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(files)+';\n'+worker);
