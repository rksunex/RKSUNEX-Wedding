// In-memory test database aur test identities. Customer data ka use nahi hota.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import './build.js';
const {default:site}=await import('./dist/server/index.js');
const db = new DatabaseSync(':memory:');
db.exec(readFileSync('drizzle/0000_studio.sql','utf8'));
const DB={prepare(sql) {
    const stmt = db.prepare(sql);
    let args=[];
    return {bind(...values){args=values;return this;},all:()=>({results:stmt.all(...args)}),first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})};
}};
async function call(user,path,data,status=200,origin='https://test.invalid') {
    const headers={'Origin':origin,'Content-Type':'application/json'};
    if(user) {
        headers['oai-authenticated-user-id']=user;
        headers['oai-authenticated-user-email']=user+'@example.com';
    }
    const req=new Request('https://test.invalid/api/'+path,{headers,method:data?'POST':'GET',body:JSON.stringify(data)});
    const res=await site.fetch(req,{DB,OWNER_EMAIL:'owner@example.com'});
    assert.equal(res.status,status,path);
    return res.json();
}
test('Save, isolate clients, assign staff, protect finance, detect stale writes and erase',async()=>{
    const form={name:'Test',phone:'9876543210',city:'Indore',date:'2031-12-01',tier:'Royal',guests:200,consent:'on',note:''};
    await call(null,'dashboard',undefined,401);
    await call(null,'enquiry',form,403,'https://other.invalid');
    await call(null,'enquiry',{...form,phone:'123'},400);
    await call(null,'enquiry',{...form,date:'2031-02-30'},400);
    await call(null,'enquiry',{...form,consent:''},400);
    const {id}=await call('one','enquiry',form,201);
    assert.equal((await call('two','dashboard')).items.length,0);
    const change={id,revision:0,assignee:'planner@example.com',quote:72000,paid:9000,refunds:700,notes:'private',stage:'Qualified'};
    await call('one','plan',change,403);
    await call('owner','plan',change,400);
    await call('owner','team',{name:'Planner',email:'planner@example.com'});
    assert.equal((await call('planner','dashboard')).items.length,0);
    await call('owner','plan',{...change,refunds:9500},400);
    await call('owner','plan',change);
    await call('owner','plan',change,409);
    await call('planner','plan',{id,revision:1,quote:0,tasks:'Meet family',schedule:'Evening'});
    const plan=(await call('one','dashboard')).items[0].plan;
    assert.equal(plan.quote,72000);
    assert.equal(plan.refunds,700);
    assert.equal(plan.notes,undefined);
    assert.equal(plan.schedule,'Evening');
    await call('owner','team',{email:'planner@example.com',remove:true});
    assert.equal((await call('planner','dashboard')).role,'client');
    await call('owner','erase',{id,revision:2});
    assert.equal((await call('one','dashboard')).items.length,0);
    for(let i=0;i<5;i++) await call(null,'enquiry',form,201);
    await call(null,'enquiry',form,429);
});
test('Public assets are served and match disk',async()=>{
    for(const path of ['index.html','portal.html','config.js','wedding.js','motion.js','portal.js','art/vows.webp','royal.css']) {
        const result=await site.fetch(new Request('https://test.invalid/'+path),{DB});
        assert.deepEqual(Buffer.from(await result.arrayBuffer()),readFileSync('public/'+path));
    }
});
