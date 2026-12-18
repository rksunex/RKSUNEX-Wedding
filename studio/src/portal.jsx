// React ke built-in hooks state aur data loading sambhalte hain. Neeche wale components hamare hain.
import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
const csrf = document.querySelector('meta[name=csrf-token]')?.content;
const money = value => '₹'+Number(value||0).toLocaleString('en-IN');
const metrics = {quote:'Quoted',booking:'Confirmed',paid:'Received',refunds:'Refunded',expenses:'Expenses',recognized:'Revenue earned'};
const client = {stage:'Stage',quote:'Quote',booking:'Booking',paid:'Paid',refunds:'Refunded',proposal:'Proposal',invoice:'Invoice / receipts',coordinator:'Coordinator',schedule:'Event schedule'};
const work = {coordinator:'Coordinator & phone',schedule:'Schedule for client',followup:'Next follow-up',notes:'Call notes',tasks:'Event tasks',vendors:'Vendors & bills'};
const options = ['New','Contacted','Qualified','Negotiation','Won','Lost'];
const today = () => new Date(Date.now()+19800000).toISOString().slice(0,10);
async function api(route,data) {
    const token = document.querySelector('meta[name=csrf-token]')?.content;
    const settings = {headers:{Accept:'application/json'}};
    if (data) {
        settings.method='POST';
        settings.headers['Content-Type']='application/json';
        if (token) settings.headers['X-CSRF-TOKEN']=token;
        settings.body=JSON.stringify(data);
    }
    const res = await fetch('/api/'+route,settings);
    if (res.status===401) return {role:'guest'};
    const body = await res.json();
    if (!res.ok) throw Error(body.error || body.message || 'Unable to save.');
    return body;
}
function Login() {
    return <section><small>Wedding desk</small><h2>Welcome <i>back</i></h2>
        <p>Sign in before sending an enquiry to keep your wedding plans, quotes and payment summary together. For a guest enquiry, contact the studio with your reference.</p>
        <a className="gold" href={csrf?'/login':'/signin-with-chatgpt?return_to=/portal.html'} target="_top">{csrf?'Sign in with email':'Sign in with ChatGPT'}</a></section>;
}
// Signed amounts use whole INR. Profit comes from earned revenue, not an enquiry estimate.
function isDue(plan) {
    return !!plan.followup && plan.followup<=today() && !['Won','Lost'].includes(plan.stage);
}
function Report({items}) {
    const totals = {};
    const won = items.filter(row=>row.plan.stage==='Won').length;
    const due = items.filter(row=>isDue(row.plan)).length;
    for (const key of Object.keys(metrics)) totals[key]=items.reduce((n,x)=>n+(x.plan[key]||0),0);
    function download() {
        const rows=items.map(x=>[x.id,x.contact.date,x.plan.stage,...Object.keys(metrics).map(key=>x.plan[key]||0),(x.plan.recognized||0)-(x.plan.expenses||0)]);
        const csv=[['Reference','Wedding date','Stage',...Object.keys(metrics),'Profit'],...rows].map(row=>row.join(',')).join('\n');
        const link=document.createElement('a');
        link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
        link.download='weddings.csv';
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),2000);
    }
    return <section><aside><h3>Filtered totals</h3><button className="textlink" onClick={download}>Download CSV</button></aside>
        <p>{items.length} enquiries · {won} won · {items.length?Math.round(100*won/items.length):0}% conversion · {due} follow-ups due</p>
        <div className="ledger">{Object.entries(metrics).map(([key,title])=><p key={key}>{title}<strong>{money(totals[key])}</strong></p>)}
        <p>Outstanding<strong>{money(items.reduce((n,x)=>n+Math.max(0,(x.plan.booking||0)-(x.plan.paid||0)+(x.plan.refunds||0)),0))}</strong></p>
        <p>Profit<strong>{money(totals.recognized-totals.expenses)}</strong></p></div></section>;
}
function Team({team,save}) {
    return <details><summary>Planner access</summary>
        <p>Planners can read assigned enquiries and manage schedules and internal notes. Check the sign-in email carefully before assigning.</p>
        {team.map(t=><p key={t.email}>{t.name} · {t.email} <button className="textlink" onClick={()=>confirm('Revoke team access?') && save('team',{email:t.email,remove:true})}>Revoke</button></p>)}
        <form onSubmit={e=>{e.preventDefault();save('team',Object.fromEntries(new FormData(e.target)))}}>
        <label>Planner name<input name="name" required maxLength="80"/></label><label>Sign-in email<input type="email" name="email" required/></label><button className="outline">Add planner</button></form>
    </details>;
}
function Wedding({item,role,team,save}) {
    const {plan,contact,id,revision}=item;
    const owner=role==='owner';
    const fields=owner?{...metrics,proposal:'Proposal for client',invoice:'Invoice or receipt details',source:'Lead source',...work}:work;
    const [message,setMessage]=useState('');
    async function update(event) {
        event.preventDefault();
        const changes=Object.fromEntries(new FormData(event.target));
        for (const key of Object.keys(metrics)) if (key in changes) changes[key]=Number(changes[key]);
        setMessage('Saving…');
        setMessage(await save('plan',{id,revision,...changes}));
    }
    function printRecord(e) {
        const paper=e.target.closest('article');
        paper.classList.add('paper');
        window.print();
        paper.classList.remove('paper');
    }
    return <article>
        <small>RKSUNEX Wedding · {plan.stage}</small>
        <h3>{contact.name} · {contact.city}</h3>
        <p>{contact.date} · {contact.guests} guests · {contact.tier} · {contact.phone}<br/>{contact.note}</p>
        <p>Enquiry {id} · {new Date(item.created).toLocaleDateString('en-IN')}</p>
        {plan.followup && <strong>{isDue(plan)?'Due':'Follow up'} · {plan.followup} · {plan.assignee || 'Unassigned'}</strong>}
        <dl>{Object.entries(client).map(([key,title])=>plan[key]!=null && plan[key]!=='' && <React.Fragment key={key}><dt>{title}</dt><dd>{metrics[key]?money(plan[key]):plan[key]}</dd></React.Fragment>)}
        {!!plan.booking && <><dt>Balance</dt><dd>{money(plan.booking-(plan.paid||0)+(plan.refunds||0))}</dd></>}</dl>
        {owner && <p>Booking profit · {money((plan.recognized||0)-(plan.expenses||0))}</p>}
        <button className="textlink" onClick={printRecord}>Print / Save PDF</button>
        {role!=='client' && <details><summary>Manage wedding</summary><form className="fields" onSubmit={update}>
            {owner && <><label>Stage<select name="stage" defaultValue={plan.stage}>{options.map(s=><option key={s}>{s}</option>)}</select></label>
            <label>Assigned planner<select name="assignee" defaultValue={plan.assignee||''}><option value="">Unassigned</option>{team.map(t=><option key={t.email} value={t.email}>{t.name} · {t.email}</option>)}</select></label></>}
            {Object.entries(fields).map(([key,title])=><label key={key}>{title}
                {metrics[key]?<input type="number" name={key} min="0" defaultValue={plan[key]||0}/>:
                key==='followup'?<input type="date" name={key} defaultValue={plan[key]}/>:
                <textarea name={key} maxLength={1600} defaultValue={plan[key]||''}/>}</label>)}
            <button className="gold">Save changes</button>
            {owner && <button type="button" onClick={()=>confirm('Permanently erase this enquiry and its financial data?') && save('erase',{id,revision})}>Delete record</button>}
        </form><output role="status">{message}</output></details>}
    </article>;
}
function Desk() {
    const [data,setData]=useState(null);
    const [message,setMessage]=useState('');
    const [query,setQuery]=useState('');
    const [period,setPeriod]=useState('');
    const [stage,setStage]=useState('');
    async function refresh() {setData(await api('dashboard'));}
    useEffect(()=>{refresh().catch(()=>setMessage('Unable to connect. Please reload.'))},[]);
    async function save(route,body) {
        try {
            const result=await api(route,body);
            if (!result.ok) throw Error('Sign in again.');
            await refresh();
            setMessage('Changes saved.');
            return 'Saved';
        } catch(e) {setMessage(e.message);return e.message;}
    }
    if (!data) return <p>{message || 'Loading…'}</p>;
    if (data.role==='guest') return <Login/>;
    const {role,items,team}=data;
    const shown=items.filter(row=>row.contact.date.startsWith(period) &&
        (!stage || (stage==='Due'?isDue(row.plan):row.plan.stage===stage)) &&
        JSON.stringify(row).toLowerCase().includes(query.trim().toLowerCase()));
    return <><aside><small>{role} access</small>{csrf?<form action="/logout" method="post"><input type="hidden" name="_token" value={csrf}/><button>Sign out</button></form>:<a target="_top" href="/signout-with-chatgpt?return_to=/">Sign out</a>}</aside>
        <h2>{role==='client'?'My wedding':'Studio dashboard'}</h2>
        <output role="status">{message}</output>
        {role==='owner' && <Team team={team} save={save}/>}
        {role!=='client' && <section className="fields">
            <label className="wide">Search<input placeholder="Name, phone, city, lead source or planner" value={query} onChange={e=>setQuery(e.target.value)}/></label>
            <label>Wedding year or month<input placeholder="YYYY or YYYY-MM" maxLength={7} value={period} onChange={e=>setPeriod(e.target.value.trim())}/></label>
            <label>Pipeline<select value={stage} onChange={e=>setStage(e.target.value)}><option value="">All stages</option><option value="Due">Follow-ups due</option>{options.map(s=><option key={s}>{s}</option>)}</select></label>
        </section>}
        {items.length===500 && <p>Showing the latest 500 enquiries only.</p>}
        {role==='owner' && <Report items={shown}/>}
        {!shown.length && <p>No matching enquiries. <a href="/#contact">Start a new enquiry</a></p>}
        {shown.map(item=><Wedding key={item.id+':'+item.revision} item={item} role={role} team={team} save={save}/>)}</>;
}
createRoot(document.getElementById('portal')).render(<Desk/>);
