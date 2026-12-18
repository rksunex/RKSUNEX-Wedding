// Third-party dependencies ko browser files mein bundle karne ka repeatable build.
import {build} from 'esbuild';
await build({entryPoints:['src/portal.jsx','src/motion.js'],outdir:'public',minify:true,bundle:true,format:'esm',legalComments:'inline'});
