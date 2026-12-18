// ES module ka scope private hai. $ aur all hamare helpers hain, jQuery nahi.
import {studio, services, packages, gallery, questions} from './config.js';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const photo = key => new URL('art/' + key + '.webp', import.meta.url).href;
const money = n => '₹' + n.toLocaleString('en-IN');
const form = $('#lead');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const still = () => reduced.matches || root.classList.contains('still');
const safePlay = (element,frames,options) => {
    if (!still()) element.animate(frames,options);
};
function setMotion(off) {
    root.classList.toggle('still',off);
    for (const button of all('#pause,#motion')) {
        button.textContent = reduced.matches ? 'Reduced motion' : off ? 'Resume motion' : 'Pause motion';
        button.disabled = reduced.matches;
    }
}
setMotion(reduced.matches);
reduced.onchange = () => setMotion(reduced.matches);
for (const button of all('#pause,#motion')) button.onclick = () => setMotion(!still());
// Har door alag hinge se rotate hota hai. Animation fail ho to bhi links usable hain.
function entrance() {
    if (still()) return;
    const gate = document.createElement('div');
    gate.className = 'gate';
    gate.innerHTML = '<div></div><div></div><img src="' + new URL('art/royal-rk.webp',import.meta.url) + '" alt=""><button>Skip intro</button>';
    document.body.append(gate);
    const close = () => {gate.remove();document.querySelector('h1 i').classList.add('revealed');};
    gate.querySelector('button').onclick = close;
    setTimeout(close,2350);
}
$('#replay').onclick = () => {
    setMotion(reduced.matches);
    window.scrollTo({top:0,behavior:'instant'});
    entrance();
};
try {
    if (!location.hash && !sessionStorage.getItem('opened')) entrance();
    sessionStorage.setItem('opened','1');
} catch { /* Private mode mein page phir bhi chalega. */ }
for (let i=0; i<14; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.cssText = 'left:'+Math.random()*93+'%;animation-duration:'+(9+Math.random()*9)+'s;animation-delay:-'+Math.random()*17+'s;scale:'+(0.3+Math.random()*.7);
    $('.petals').append(petal);
}
// Timer sirf visible hero par slide badalta hai.
let slide = 0;
function showSlide(index) {
    slide = index;
    all('.slides img').forEach((image,i) => image.classList.toggle('current',i===index));
    all('#dots button').forEach((dot,i) => dot.setAttribute('aria-pressed',i===index));
}
gallery.slice(0,3).forEach(([key,name],i) => {
    if (i) {
        const img = new Image();
        img.src = photo(key);
        img.alt = name;
        $('.slides').append(img);
    }
    const dot = document.createElement('button');
    dot.setAttribute('aria-label',name);
    dot.onclick = () => showSlide(i);
    $('#dots').append(dot);
});
showSlide(0);
setInterval(() => {
    if (!still() && !document.hidden && scrollY < innerHeight/2) showSlide((slide+1)%3);
},9500);
function toggleMenu(open) {
    $('#menu').classList.toggle('open',open);
    $('#burger').setAttribute('aria-expanded',open);
    $('#burger').textContent = open ? 'Close' : 'Menu';
}
$('#burger').onclick = () => toggleMenu(!$('#menu').classList.contains('open'));
$('#menu').onclick = () => toggleMenu(false);
document.addEventListener('keydown',event => {
    if (event.key==='Escape') toggleMenu(false);
});
// Sirf trusted config se markup banta hai. Visitor ka data textContent se dikhta hai.
function accordion(container,rows) {
    rows.forEach(([title,key,copy],i) => {
        const box = document.createElement('details');
        box.name = container.id;
        box.innerHTML = '<summary>'+title+'</summary><p>'+(copy || key)+'</p>';
        if (copy) {
            box.open = i===0;
            box.ontoggle = () => {
                if (!box.open) return;
                $('#serviceImage').src = photo(key);
                safePlay($('#serviceImage'),[{opacity:.35,transform:'scale(1.08)'},{opacity:1,transform:'none'}],750);
            };
        }
        container.append(box);
    });
}
accordion($('#serviceList'),services);
accordion($('#answers'),questions);
const viewer = $('#viewer');
let album = gallery;
let position = 0;
function view(i) {
    position = (i + album.length) % album.length;
    const [key,title] = album[position];
    $('#viewer img').src = photo(key);
    $('#viewer img').alt = title;
    $('#viewer span').textContent = title;
    if (!viewer.open) viewer.showModal();
    safePlay($('#viewer img'),[{opacity:.3},{opacity:1}],420);
}
function filter(category) {
    album = gallery.filter(row => category==='All' || row[2]===category);
    all('#filters button').forEach(button => button.setAttribute('aria-pressed',category===button.textContent));
    $('.mosaic').replaceChildren();
    album.forEach(([key,title],i) => {
        const tile = document.createElement('button');
        tile.className = 'reveal';
        tile.innerHTML = '<img loading="lazy" src="'+photo(key)+'" alt=""><span>'+title+'</span>';
        tile.onclick = () => view(i);
        $('.mosaic').append(tile);
        safePlay(tile,[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:440,delay:i*55,fill:'backwards'});
    });
}
for (const category of ['All',...new Set(gallery.map(row=>row[2]))]) {
    const button = document.createElement('button');
    button.textContent = category;
    button.onclick = () => filter(category);
    $('#filters').append(button);
}
filter('All');
$('#next').onclick = () => view(position+1);
$('#prev').onclick = () => view(position-1);
viewer.onkeydown = event => {
    if (event.key==='ArrowRight') view(position+1);
    if (event.key==='ArrowLeft') view(position-1);
};
$('#privacy').onclick = () => $('#notice').showModal();
for (const button of all('.close')) button.onclick = () => button.closest('dialog').close();
// Calculator sirf planning fee aur ek meal estimate jodta hai.
const tier = $('#tier');
const fields = form.elements;
packages.forEach(([name,price,tag,...perks],i) => {
    tier.add(new Option(name,name));
    fields.tier.add(new Option(name,name));
    const card = document.createElement('article');
    card.innerHTML = '<h3>'+name+'</h3><span class="price">'+(price?'From '+money(price):'By quote')+'</span><p>'+tag+'</p><ul>'+perks.map(perk=>'<li>'+perk+'</li>').join('')+'</ul><button class="outline">Enquire</button>';
    card.querySelector('button').onclick = () => {
        tier.selectedIndex = fields.tier.selectedIndex = i;
        calculate();
        location.hash = 'contact';
    };
    $('.cards').append(card);
});
function calculate() {
    const count = $('#guests').valueAsNumber;
    const plate = $('#plate').valueAsNumber;
    const fee = packages[tier.selectedIndex][1];
    const valid = [$('#plate'),$('#guests')].every(input => input.value && input.checkValidity());
    const limit = [100,300,500,5000][tier.selectedIndex];
    $('#sum').textContent = !valid ? 'Enter valid guest and plate amounts.' : count>limit ? 'Choose a larger service or Bespoke.' : money(count*plate+fee)+(fee?' estimated':' + custom planning fee');
    $('#useEstimate').hidden = !valid || count>limit;
    safePlay($('#sum'),[{opacity:.4},{opacity:1}],300);
}
for (const input of all('.estimate input,.estimate select')) input.oninput = calculate;
calculate();
$('#useEstimate').onclick = () => {
    fields.tier.value = tier.value;
    fields.guests.value = $('#guests').value;
    if (!fields.note.value) fields.note.value = 'Meal budget per person ₹'+$('#plate').value;
};
$('.estimate').addEventListener('change',calculate);
for (const link of all('.mail')) {
    link.textContent = studio.email;
    link.href = 'mailto:'+studio.email;
}
$('#city').textContent = studio.city;
if (studio.whatsapp) {
    const link = document.createElement('a');
    link.href = 'https://wa.me/'+studio.whatsapp;
    link.textContent = 'Chat on WhatsApp';
    $('#city').after(link);
}
fields.date.min = new Date(Date.now()+19800000).toISOString().slice(0,10);
form.onsubmit = async event => {
    event.preventDefault();
    const result = $('#result');
    const submit = form.querySelector('.gold');
    if (submit.disabled) return;
    submit.disabled = true;
    result.textContent = 'Saving your request…';
    try {
        const data = Object.fromEntries(new FormData(form));
        const csrf = document.querySelector('meta[name=csrf-token]')?.content;
        if (csrf) data._token = csrf;
        const response = await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
        const body = await response.json();
        if (!response.ok || !body.id) throw Error(body.error || body.message || 'Please try again.');
        form.reset();
        result.textContent = 'Enquiry saved. Your reference is '+body.id+'. We will contact you by phone. This is not a confirmed booking.';
        safePlay(result,[{opacity:0},{opacity:1}],600);
    } catch (err) {
        result.textContent = 'Unable to confirm receipt. '+(err instanceof SyntaxError?'':err.message)+' You can also email '+studio.email;
    } finally {
        submit.disabled = false;
    }
};
// Scroll observer ek baar reveal karta hai. JS ya motion band ho to content visible rahega.
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        }
    },{threshold:.06});
    all('.reveal,.cards,.mosaic button').forEach(node => {
        node.classList.add('watch');
        observer.observe(node);
    });
    const nav = new IntersectionObserver(entries => {
        for (const e of entries) if (e.isIntersecting) {
            all('#menu a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));
        }
    },{rootMargin:'-20% 0px -52% 0px'});
    all('main section[id]').forEach(section => nav.observe(section));
}
$('#terms').onclick = () => $('#conditions').showModal();
