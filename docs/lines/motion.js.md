# motion.js

Three.js scene aur GSAP interactions ka order.

[Sab files](README.md) · [Source code](../../studio/src/motion.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/src/motion.js#L1) | <code>// GSAP letter reveal aur Three.js curved petals. WebGL unavailable ho to CSS petals chalegi.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/src/motion.js#L2) | <code>import {gsap} from 'gsap';</code> | GSAP library animation functions deti hai. |
| [3](../../studio/src/motion.js#L3) | <code>import {Scene,PerspectiveCamera,WebGLRenderer,Mesh,MeshStandardMaterial,PlaneGeometry,DirectionalLight,AmbientLight,DoubleSide} from 'three';</code> | Three se sirf scene ke required exports import karo. |
| [4](../../studio/src/motion.js#L4) | <code>const hero = document.querySelector('#home');</code> | Hero element ki dimensions aur children ka reference. |
| [5](../../studio/src/motion.js#L5) | <code>const motion = matchMedia('(prefers-reduced-motion: reduce)');</code> | Device ki animation choice padho. |
| [6](../../studio/src/motion.js#L6) | <code>if (!motion.matches &amp;&amp; hero) {</code> | Hero hai aur motion allowed hai tabhi start karo. |
| [7](../../studio/src/motion.js#L7) | <code>gsap.from('h1 i',{clipPath:'inset(0 100% 0 0)',duration:1.55,delay:document.querySelector('.gate')?1.05:.1,ease:'power2.out'});</code> | Italic line ka clipping mask left se right kholo. Entrance par delay zyada hai. |
| [8](../../studio/src/motion.js#L8) | <code>try { petals(); } catch { /* CSS petals stay visible on older devices. */ }</code> | 3D start try karo. GPU unavailable hua to pehle ki CSS petals bachengi. |
| [9](../../studio/src/motion.js#L9) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [10](../../studio/src/motion.js#L10) | <code>function petals() {</code> | Apna scene initialization function. |
| [11](../../studio/src/motion.js#L11) | <code>const layer=hero.querySelector('.petals');</code> | Hero ki decorative layer khojo. |
| [12](../../studio/src/motion.js#L12) | <code>const renderer=new WebGLRenderer({alpha:true,antialias:true});</code> | Transparent antialiased WebGL canvas banao. |
| [13](../../studio/src/motion.js#L13) | <code>renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));</code> | GPU work bachane ke liye resolution ko 1.5 ratio par cap karo. |
| [14](../../studio/src/motion.js#L14) | <code>const scene=new Scene();</code> | Objects ke liye empty scene banao. |
| [15](../../studio/src/motion.js#L15) | <code>const camera=new PerspectiveCamera(45,1,.1,30);</code> | 45 degree view, temporary aspect aur near/far planes set karo. |
| [16](../../studio/src/motion.js#L16) | <code>camera.position.z=10;</code> | Camera ko petals se peeche rakho. |
| [17](../../studio/src/motion.js#L17) | <code>function resize() {</code> | Apna resize callback. |
| [18](../../studio/src/motion.js#L18) | <code>camera.aspect=hero.clientWidth/hero.clientHeight;</code> | Available width aur height ka ratio nikalo. |
| [19](../../studio/src/motion.js#L19) | <code>camera.updateProjectionMatrix();</code> | Camera ki projection nayi aspect se recalculate karo. |
| [20](../../studio/src/motion.js#L20) | <code>renderer.setSize(hero.clientWidth,hero.clientHeight);</code> | Canvas size hero se match karo. |
| [21](../../studio/src/motion.js#L21) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [22](../../studio/src/motion.js#L22) | <code>resize();</code> | Initial size turant set karo. |
| [23](../../studio/src/motion.js#L23) | <code>new ResizeObserver(resize).observe(hero);</code> | Viewport ya content se hero resize ho to adjust karo. |
| [24](../../studio/src/motion.js#L24) | <code>const light=new DirectionalLight(0xffead4,2.5);</code> | Warm directional light banao. |
| [25](../../studio/src/motion.js#L25) | <code>light.position.set(3,5,2);</code> | Light ko ek taraf aur upar rakho. |
| [26](../../studio/src/motion.js#L26) | <code>scene.add(light,new AmbientLight(0xffd6d0,1.25));</code> | Soft ambient light se doosri side bhi visible rahe. |
| [27](../../studio/src/motion.js#L27) | <code>// Plane ke vertices ko curve aur taper karke pankhudi banate hain.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [28](../../studio/src/motion.js#L28) | <code>const geo=new PlaneGeometry(.17,.21,12,12);</code> | 12×12 segments ka plane curvature ke liye points deta hai. |
| [29](../../studio/src/motion.js#L29) | <code>const points=geo.attributes.position;</code> | Geometry ka vertex buffer lo. |
| [30](../../studio/src/motion.js#L30) | <code>for(let i=0;i&lt;points.count;i++) {</code> | Har vertex ko ek baar edit karo. |
| [31](../../studio/src/motion.js#L31) | <code>const x=points.getX(i),y=points.getY(i);</code> | Original horizontal aur vertical coordinates padho. |
| [32](../../studio/src/motion.js#L32) | <code>points.setXYZ(i,x*Math.sqrt(Math.max(0,1-(y/.106)**2))*(1+3*y),y,x*x*6+y*y*2);</code> | Square root se rounded edge, y se taper aur square terms se curved z depth banao. |
| [33](../../studio/src/motion.js#L33) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [34](../../studio/src/motion.js#L34) | <code>geo.computeVertexNormals();</code> | Curved surface par lighting ke liye normals dobara nikalo. |
| [35](../../studio/src/motion.js#L35) | <code>const material=new MeshStandardMaterial({color:0xe02d52,side:DoubleSide,roughness:.6});</code> | Rose material ki dono sides visible rakho. |
| [36](../../studio/src/motion.js#L36) | <code>const blooms=Array.from({length:20},()=&gt;{</code> | 20 petals ka array banao. |
| [37](../../studio/src/motion.js#L37) | <code>const mesh=new Mesh(geo,material);</code> | Geometry aur material ko reuse karke naya mesh banao. |
| [38](../../studio/src/motion.js#L38) | <code>scene.add(mesh);</code> | Mesh ko scene mein add karo. |
| [39](../../studio/src/motion.js#L39) | <code>return {mesh,x:Math.random()-.5,offset:Math.random()*15,depth:Math.random()*5-3};</code> | Position, timing aur depth ko randomize karo. |
| [40](../../studio/src/motion.js#L40) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [41](../../studio/src/motion.js#L41) | <code>let elapsed=0,last=0;</code> | Last timestamp aur animation ka accumulated time rakho. |
| [42](../../studio/src/motion.js#L42) | <code>function frame(ms) {</code> | Har frame timestamp leta hai. |
| [43](../../studio/src/motion.js#L43) | <code>const delta=Math.min(.04,(ms-last)/1000);</code> | Seconds mein interval nikalo, lag ke baad bahut badi jump rokne ke liye cap karo. |
| [44](../../studio/src/motion.js#L44) | <code>last=ms;</code> | Agli calculation ke liye current time rakho. |
| [45](../../studio/src/motion.js#L45) | <code>if (document.hidden &#124;&#124; motion.matches &#124;&#124; document.documentElement.classList.contains('still') &#124;&#124; scrollY&gt;hero.offsetHeight+100) return;</code> | Tab hidden, pause, reduced motion ya hero off-screen hone par render skip karo. |
| [46](../../studio/src/motion.js#L46) | <code>elapsed+=delta;</code> | Sirf active frames ka time jodo. |
| [47](../../studio/src/motion.js#L47) | <code>for(const {mesh,x,offset,depth} of blooms) {</code> | Har mesh ke individual parameters lo. |
| [48](../../studio/src/motion.js#L48) | <code>const t=elapsed+offset;</code> | Offset se sab ek saath nahi girte. |
| [49](../../studio/src/motion.js#L49) | <code>mesh.position.set(x*camera.aspect*11+Math.sin(t)*.45,6.5-(t*(.65+offset/40))%13,depth);</code> | Sine se hawa ka drift, modulo se fall cycle aur z se depth do. |
| [50](../../studio/src/motion.js#L50) | <code>mesh.rotation.set(t*1.25,t*.75,t*.42);</code> | Teen axes par alag speed ka spin do. |
| [51](../../studio/src/motion.js#L51) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [52](../../studio/src/motion.js#L52) | <code>renderer.render(scene,camera);</code> | Camera se scene draw karo. |
| [53](../../studio/src/motion.js#L53) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [54](../../studio/src/motion.js#L54) | <code>renderer.setAnimationLoop(frame);</code> | Three.js ko frame scheduling do. |
| [55](../../studio/src/motion.js#L55) | <code>layer.replaceChildren(renderer.domElement);</code> | Successful setup ke baad fallback elements ki jagah canvas lagao. |
| [56](../../studio/src/motion.js#L56) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [57](../../studio/src/motion.js#L57) | <code>// Fine pointer par hi magnetic movement lagao. MatchMedia settings badalne par GSAP cleanup karta hai.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [58](../../studio/src/motion.js#L58) | <code>import {ScrollTrigger} from 'gsap/ScrollTrigger';</code> | GSAP ka scroll plugin import karo. |
| [59](../../studio/src/motion.js#L59) | <code>gsap.registerPlugin(ScrollTrigger);</code> | GSAP ko plugin se jodo. |
| [60](../../studio/src/motion.js#L60) | <code>const effects=gsap.matchMedia();</code> | Responsive effects ko ek matchMedia context mein rakho. |
| [61](../../studio/src/motion.js#L61) | <code>function enhance() {</code> | Apna enhancement setup function. |
| [62](../../studio/src/motion.js#L62) | <code>if (document.documentElement.classList.contains('still')) return;</code> | Manual pause mein effects register mat karo. |
| [63](../../studio/src/motion.js#L63) | <code>effects.add('(prefers-reduced-motion: no-preference) and (min-width: 901px)',()=&gt;{</code> | Wide screen aur motion allowed ho tab setup karo. |
| [64](../../studio/src/motion.js#L64) | <code>const photo=document.querySelector('[data-parallax]');</code> | Journal ka marked photo khojo. |
| [65](../../studio/src/motion.js#L65) | <code>gsap.fromTo(photo,{scale:1.16,yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:photo.parentElement,scrub:true}});</code> | Scroll progress ko vertical photo movement se jodo. Extra scale edges cover karta hai. |
| [66](../../studio/src/motion.js#L66) | <code>const buttons=[...document.querySelectorAll('.heroCopy .actions a')];</code> | Hero ke dono action links lo. |
| [67](../../studio/src/motion.js#L67) | <code>if (!matchMedia('(pointer:fine)').matches) return;</code> | Touch-only device ko mouse tracking nahi chahiye. |
| [68](../../studio/src/motion.js#L68) | <code>const controller=new AbortController();</code> | Ek signal se saare listeners hata sakte hain. |
| [69](../../studio/src/motion.js#L69) | <code>for (const button of buttons) {</code> | Dono buttons ke liye handlers lagao. |
| [70](../../studio/src/motion.js#L70) | <code>button.addEventListener('pointermove',event=&gt;{</code> | Pointer ki movement suno. |
| [71](../../studio/src/motion.js#L71) | <code>const box=button.getBoundingClientRect();</code> | Button ka current rectangle lo. |
| [72](../../studio/src/motion.js#L72) | <code>button.style.translate=(event.clientX-box.left-box.width/2)*.09+'px '+(event.clientY-box.top-box.height/2)*.16+'px';</code> | Centre se cursor ki doori ka chhota hissa translate karo. |
| [73](../../studio/src/motion.js#L73) | <code>},{signal:controller.signal});</code> | Cleanup signal listener se jodo. |
| [74](../../studio/src/motion.js#L74) | <code>button.addEventListener('pointerleave',()=&gt;button.style.translate='',{signal:controller.signal});</code> | Pointer hatne par button centre mein wapas aaye. |
| [75](../../studio/src/motion.js#L75) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [76](../../studio/src/motion.js#L76) | <code>return ()=&gt;{controller.abort();buttons.forEach(button=&gt;button.style.translate='');};</code> | Media condition badle to listeners aur offset clean karo. |
| [77](../../studio/src/motion.js#L77) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [78](../../studio/src/motion.js#L78) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [79](../../studio/src/motion.js#L79) | <code>enhance();</code> | First render ke effects activate karo. |
| [80](../../studio/src/motion.js#L80) | <code>new MutationObserver(()=&gt;{effects.revert();enhance();}).observe(document.documentElement,{attributeFilter:['class']});</code> | Root class badalne par previous GSAP effects revert karke pause state dobara padho. |
