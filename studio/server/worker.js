// Worker ka public entry point. Sites sign-in verify karke identity headers set karta hai.
const reply = (data,status=200) => Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const error = (message,status=400) => reply({error:message},status);
const isText = (value,max) => typeof value==='string' && value.trim().length>0 && value.length<=max;
const inRange = (value,limit) => Number.isSafeInteger(value) && value>=0 && value<=limit;
const validDate = d => /^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const stages = ['New','Contacted','Qualified','Negotiation','Won','Lost'];
// Explicit field lists keep client, team and owner views separate.
const shared = ['stage','quote','booking','paid','refunds','schedule','coordinator','proposal','invoice'];
const internal = ['assignee','followup','notes','tasks','vendors','source'];
const financial = ['expenses','recognized'];
function present(record,role) {
    const plan = JSON.parse(record.plan);
    const keys = role==='owner' ? [...shared,...internal,...financial] : role==='team' ? [...shared,...internal] : shared;
    const visible = Object.fromEntries(keys.map(k=>[k,plan[k]]));
    return {id:record.id,created:record.created,revision:record.revision,contact:JSON.parse(record.contact),plan:visible};
}
// Anonymous lead creation. Network fingerprint rotates daily, raw IP database mein nahi jaata.
async function submit(db,data,request,user) {
    const {name,phone,city,date,guests,tier,note,consent,fax} = data;
    const today = new Date(Date.now()+19800000).toISOString().slice(0,10);
    if (!isText(name,80) || !isText(city,90) || !isText(phone,24) || !/^\+?\d{8,15}$/.test(phone.replace(/[ ()-]/g,''))) return error('Check name, location and phone (8–15 digits).');
    if (!isText(date,10) || !validDate(date) || date<today || !Number(guests) || !inRange(Number(guests),5000)) return error('Choose a valid future date and 1–5000 guests.');
    if (!['Intimate','Signature','Royal','Bespoke'].includes(tier) || typeof note!=='string' || note.length>700 || consent!=='on' || fax) return error('Please check your planning service and consent.');
    const id = crypto.randomUUID();
    const now = Date.now();
    const source = request.headers.get('cf-connecting-ip') || user || phone;
    const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(today+source));
    const fingerprint = Array.from(new Uint8Array(digest)).join('-');
    const contact = JSON.stringify({name,phone,city,date,guests:Number(guests),tier,note,consent:true});
    const initial = JSON.stringify({stage:'New',source:'Website',followup:new Date(now+106200000).toISOString().slice(0,10)});
    const saved = await db.prepare('INSERT INTO weddings SELECT ?,?,?,?,?,?,0 WHERE (SELECT COUNT(*) FROM weddings WHERE fingerprint=? AND created>?) < 5')
        .bind(id,user,fingerprint,now,contact,initial,fingerprint,now-600000).run();
    return saved.meta.changes ? reply({id},201) : error('Please wait ten minutes before trying again.',429);
}
async function api(request,env,path) {
    const db = env.DB;
    const user = request.headers.get('oai-authenticated-user-id');
    const email = (request.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase();
    const writing = request.method==='POST';
    let data;
    if (writing) {
        if (request.headers.get('Origin')!==new URL(request.url).origin || !request.headers.get('Content-Type')?.startsWith('application/json')) return error('Invalid request origin or format.',403);
        const raw = await request.text();
        if (raw.length>32000) return error('Form too long.',413);
        try { data = JSON.parse(raw); } catch { return error('Invalid JSON.'); }
        if (!data || typeof data!=='object') return error('Missing data.');
        if (path==='/api/enquiry') return submit(db,data,request,user);
    }
    if (!user) return error('Please sign in.',401);
    const owner = !!email && email===env.OWNER_EMAIL;
    const member = !owner && email && await db.prepare('SELECT name FROM team WHERE email=?').bind(email).first();
    const role = owner ? 'owner' : member ? 'team' : 'client';
    const scope = owner ? '1=1' : member ? "json_extract(plan,'$.assignee')=?" : 'visitor=?';
    const params = owner ? [] : [member ? email : user];
    if (path==='/api/dashboard' && request.method==='GET') {
        const query = db.prepare('SELECT * FROM weddings WHERE '+scope+' ORDER BY created DESC LIMIT 500');
        const records = await (owner ? query : query.bind(...params)).all();
        const team = owner ? (await db.prepare('SELECT * FROM team ORDER BY name').all()).results : [];
        return reply({role,team,items:records.results.map(record=>present(record,role))});
    }
    if (!writing || role==='client') return error('Not authorised.',403);
    if (path==='/api/team' && owner) {
        if (!isText(data.email,180) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) || data.email.toLowerCase()===email) return error('Check team email.');
        if (data.remove===true) await db.prepare('DELETE FROM team WHERE email=?').bind(data.email.toLowerCase()).run();
        else if (isText(data.name,80)) await db.prepare("INSERT OR REPLACE INTO team VALUES (?,'team',?)").bind(data.email.toLowerCase(),data.name).run();
        else return error('Name required.');
        return reply({ok:true});
    }
    if (!isText(data.id,40) || !inRange(data.revision,1e9)) return error('Invalid reference.');
    const previous = await db.prepare('SELECT * FROM weddings WHERE id=? AND '+scope).bind(data.id,...params).first();
    if (!previous) return error('Record unavailable.',404);
    if (owner && path==='/api/erase') {
        const deleted = await db.prepare('DELETE FROM weddings WHERE id=? AND revision=?').bind(data.id,data.revision).run();
        return deleted.meta.changes ? reply({ok:true}) : error('Reload before deleting.',409);
    }
    if (path!=='/api/plan') return error('Action unavailable.',404);
    const plan = JSON.parse(previous.plan);
    const allowed = owner ? [...internal,...shared,...financial] : ['notes','followup','tasks','vendors','schedule','coordinator'];
    for (const key of allowed) {
        const value = data[key];
        if (value===undefined) continue;
        if (['quote','booking','paid','refunds',...financial].includes(key)) {
            if (!inRange(value,1000000000)) return error('Use whole rupees between 0 and 100 crore.');
        } else if (typeof value!=='string' || value.length>1600) return error('Invalid or long text.');
        if (key==='stage' && !stages.includes(value)) return error('Unknown stage.');
        if (key==='followup' && value && !validDate(value)) return error('Invalid date.');
        if (key==='assignee' && value && !(await db.prepare('SELECT name FROM team WHERE email=?').bind(value).first())) return error('Choose a registered planner.');
        plan[key]=value;
    }
    if ((plan.refunds||0)>(plan.paid||0) || (plan.recognized||0)>(plan.booking||0)) return error('Check refunds against receipts and revenue against booking.');
    const updated = await db.prepare('UPDATE weddings SET plan=?,revision=revision+1 WHERE id=? AND revision=?').bind(JSON.stringify(plan),data.id,data.revision).run();
    return updated.meta.changes ? reply({ok:true}) : error('Record changed. Refresh before editing.',409);
}
export default {
    async fetch(request,env) {
        const path = new URL(request.url).pathname;
        if (path.startsWith('/api/')) {
            try { return await api(request,env,path); } catch { return error('Service temporarily unavailable.',503); }
        }
        const item = assets[path==='/'?'/index.html':path];
        if (!item || !Array.isArray(item)) return new Response('Not found',{status:404});
        const [mime,bytes] = item;
        return new Response(Uint8Array.from(atob(bytes),char=>char.charCodeAt(0)),{headers:{
            'Content-Type':mime, 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'same-origin',
            'Cache-Control':path.startsWith('/art/')?'public,max-age=86400':'no-cache',
            'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'"
        }});
    }
};
