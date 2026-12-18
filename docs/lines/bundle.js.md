# bundle.js

JSX se browser JavaScript.

[Sab files](README.md) · [Source code](../../studio/bundle.js)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../studio/bundle.js#L1) | <code>// Third-party dependencies ko browser files mein bundle karne ka repeatable build.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [2](../../studio/bundle.js#L2) | <code>import {build} from 'esbuild';</code> | esbuild ka public build API. |
| [3](../../studio/bundle.js#L3) | <code>await build({entryPoints:['src/portal.jsx','src/motion.js'],outdir:'public',minify:true,bundle:true,format:'esm',legalComments:'inline'});</code> | Do source entries ki imports resolve karke minified ES bundles public folder mein likho. |
