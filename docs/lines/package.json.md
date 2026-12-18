# package.json

Node dependencies aur scripts.

[Sab files](README.md) · [Source code](../../studio/package.json)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/package.json#L1) | <code>{</code> | Node manifest. |
| [2](../../studio/package.json#L2) | <code>"private": true,</code> | Accidental npm publish block karo. |
| [3](../../studio/package.json#L3) | <code>"type": "module",</code> | ES module imports enable karo. |
| [4](../../studio/package.json#L4) | <code>"scripts": {</code> | Terminal shortcuts. |
| [5](../../studio/package.json#L5) | <code>"build": "node bundle.js &amp;&amp; node build.js",</code> | Pehle browser bundles, phir Worker package banao. |
| [6](../../studio/package.json#L6) | <code>"test": "node --test tests.js",</code> | Node test runner chalao. |
| [7](../../studio/package.json#L7) | <code>"dev": "node preview.js"</code> | Temporary preview server start karo. |
| [8](../../studio/package.json#L8) | <code>},</code> | Scripts khatam. |
| [9](../../studio/package.json#L9) | <code>"dependencies": {</code> | Runtime libraries. |
| [10](../../studio/package.json#L10) | <code>"react": "19.2.3",</code> | React state aur components. |
| [11](../../studio/package.json#L11) | <code>"react-dom": "19.2.3",</code> | Browser mein React rendering. |
| [12](../../studio/package.json#L12) | <code>"gsap": "3.13.0",</code> | Timeline aur scroll animation. |
| [13](../../studio/package.json#L13) | <code>"three": "0.180.0"</code> | WebGL 3D graphics. |
| [14](../../studio/package.json#L14) | <code>},</code> | Dependencies group khatam. |
| [15](../../studio/package.json#L15) | <code>"devDependencies": {</code> | Build time tooling. |
| [16](../../studio/package.json#L16) | <code>"esbuild": "0.25.12"</code> | JSX aur JS compile karne ka esbuild version. |
| [17](../../studio/package.json#L17) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [18](../../studio/package.json#L18) | <code>}</code> | Andar ka block yahan poora hota hai. |
