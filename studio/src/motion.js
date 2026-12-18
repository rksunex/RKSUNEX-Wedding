// GSAP letter reveal aur Three.js curved petals. WebGL unavailable ho to CSS petals chalegi.
import {gsap} from 'gsap';
import {Scene,PerspectiveCamera,WebGLRenderer,Mesh,MeshStandardMaterial,PlaneGeometry,DirectionalLight,AmbientLight,DoubleSide} from 'three';
const hero = document.querySelector('#home');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && hero) {
    gsap.from('h1 i',{clipPath:'inset(0 100% 0 0)',duration:1.55,delay:document.querySelector('.gate')?1.05:.1,ease:'power2.out'});
    try { petals(); } catch { /* CSS petals stay visible on older devices. */ }
}
function petals() {
    const layer=hero.querySelector('.petals');
    const renderer=new WebGLRenderer({alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));
    const scene=new Scene();
    const camera=new PerspectiveCamera(45,1,.1,30);
    camera.position.z=10;
    function resize() {
        camera.aspect=hero.clientWidth/hero.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(hero.clientWidth,hero.clientHeight);
    }
    resize();
    new ResizeObserver(resize).observe(hero);
    const light=new DirectionalLight(0xffead4,2.5);
    light.position.set(3,5,2);
    scene.add(light,new AmbientLight(0xffd6d0,1.25));
    // Plane ke vertices ko curve aur taper karke pankhudi banate hain.
    const geo=new PlaneGeometry(.17,.21,12,12);
    const points=geo.attributes.position;
    for(let i=0;i<points.count;i++) {
        const x=points.getX(i),y=points.getY(i);
        points.setXYZ(i,x*Math.sqrt(Math.max(0,1-(y/.106)**2))*(1+3*y),y,x*x*6+y*y*2);
    }
    geo.computeVertexNormals();
    const material=new MeshStandardMaterial({color:0xe02d52,side:DoubleSide,roughness:.6});
    const blooms=Array.from({length:20},()=>{
        const mesh=new Mesh(geo,material);
        scene.add(mesh);
        return {mesh,x:Math.random()-.5,offset:Math.random()*15,depth:Math.random()*5-3};
    });
    let elapsed=0,last=0;
    function frame(ms) {
        const delta=Math.min(.04,(ms-last)/1000);
        last=ms;
        if (document.hidden || motion.matches || document.documentElement.classList.contains('still') || scrollY>hero.offsetHeight+100) return;
        elapsed+=delta;
        for(const {mesh,x,offset,depth} of blooms) {
            const t=elapsed+offset;
            mesh.position.set(x*camera.aspect*11+Math.sin(t)*.45,6.5-(t*(.65+offset/40))%13,depth);
            mesh.rotation.set(t*1.25,t*.75,t*.42);
        }
        renderer.render(scene,camera);
    }
    renderer.setAnimationLoop(frame);
    layer.replaceChildren(renderer.domElement);
}
// Fine pointer par hi magnetic movement lagao. MatchMedia settings badalne par GSAP cleanup karta hai.
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const effects=gsap.matchMedia();
function enhance() {
    if (document.documentElement.classList.contains('still')) return;
    effects.add('(prefers-reduced-motion: no-preference) and (min-width: 901px)',()=>{
        const photo=document.querySelector('[data-parallax]');
        gsap.fromTo(photo,{scale:1.16,yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:photo.parentElement,scrub:true}});
        const buttons=[...document.querySelectorAll('.heroCopy .actions a')];
        if (!matchMedia('(pointer:fine)').matches) return;
        const controller=new AbortController();
        for (const button of buttons) {
            button.addEventListener('pointermove',event=>{
                const box=button.getBoundingClientRect();
                button.style.translate=(event.clientX-box.left-box.width/2)*.09+'px '+(event.clientY-box.top-box.height/2)*.16+'px';
            },{signal:controller.signal});
            button.addEventListener('pointerleave',()=>button.style.translate='',{signal:controller.signal});
        }
        return ()=>{controller.abort();buttons.forEach(button=>button.style.translate='');};
    });
}
enhance();
new MutationObserver(()=>{effects.revert();enhance();}).observe(document.documentElement,{attributeFilter:['class']});
