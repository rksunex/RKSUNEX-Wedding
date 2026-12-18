# Apna source line by line samjhein

Har page par number se GitHub mein usi source line par ja sakte hain. Code aur Hinglish explanation saath padhein. Blank line ka kaam blocks ko alag karna hai. Numbering is release ki hai, edit ke baad line numbers shift ho sakte hain.

[Reading order](../../README.md) · [Functions aur scope](../LEARN.md) · [Windows setup](../SETUP.md)

Is guide mein current application, WordPress starter, build scripts, tests aur editable settings hain. Compiler se bani public/portal.js aur public/motion.js ke liye src ke pages dekhein. Library internals, lockfiles, licences, images, ignore lists aur purana legacy demo is guide se bahar hain.

- [laravel/app/Studio.php](Studio.php.md) · Controller mein request aane se response jaane tak ka flow.
- [laravel/routes/web.php](web.php.md) · URL ko code se milayein aur login ka session trace karein.
- [laravel/routes/console.php](console.php.md) · Command line par local account banana.
- [laravel/database/migrations/2026_01_01_000001_create_studio.php](2026_01_01_000001_create_studio.php.md) · MySQL tables aur unke beech relation.
- [studio/src/portal.jsx](portal.jsx.md) · React 19 desk. Neeche se createRoot, phir Desk, phir uske child components padhein.
- [studio/public/wedding.js](wedding.js.md) · Browser mein har action ka event aur uska result.
- [studio/src/motion.js](motion.js.md) · Three.js scene aur GSAP interactions ka order.
- [studio/server/worker.js](worker.js.md) · Live server ke trusted identity headers sirf Sites platform ke peeche use karein.
- [studio/public/index.html](index.html.md) · Customer page ke semantic sections, inputs aur JS connection points.
- [studio/public/portal.html](portal.html.md) · React ke liye HTML shell.
- [studio/public/config.js](config.js.md) · Content yahan badlein. Tier ka naam badle to dono backends ki allowlist bhi badlein.
- [studio/public/royal.css](royal.css.md) · CSS cascade upar se neeche. Same specificity par baad ki matching rule jeetegi.
- [studio/public/desk.css](desk.css.md) · Dashboard layout aur print rules.
- [laravel/artisan](artisan.md) · Terminal ka PHP entry point.
- [laravel/public/index.php](index.php.md) · Web request ka entry point.
- [laravel/bootstrap/app.php](app.php.md) · Framework bootstrap aur route binding.
- [laravel/bootstrap/providers.php](providers.php.md) · Extra service providers.
- [laravel/assets.php](assets.php.md) · Browser assets build ke baad Laravel mein kaise aate hain.
- [laravel/resources/views/login.blade.php](login.blade.php.md) · Email login ki Blade view.
- [laravel/.env.example](.env.example.md) · Example settings ko local .env mein copy karein. Real values commit na karein.
- [laravel/public/.htaccess](.htaccess.md) · Apache par mod_rewrite aur AllowOverride ki zaroorat hai.
- [laravel/composer.json](composer.json.md) · PHP dependencies aur autoload.
- [studio/package.json](package.json.md) · Node dependencies aur scripts.
- [studio/drizzle/0000_studio.sql](0000_studio.sql.md) · Hosted D1 schema. Laravel ke liye migration alag hai.
- [studio/build.js](build.js.md) · Hosted server ke assets pack karna.
- [studio/bundle.js](bundle.js.md) · JSX se browser JavaScript.
- [studio/preview.js](preview.js.md) · Temporary local Node server. Isme sign-in aur persistent storage nahi chalte.
- [studio/tests.js](tests.js.md) · Fake accounts ki help se repeatable API regression checks.
- [studio/public/art/crest.svg](crest.svg.md) · Purana lightweight vector option. Current logo WebP hai.
- [studio/public/art/filigree.svg](filigree.svg.md) · Palace doors ka repeated texture.
- [wordpress/rk-enquiries/rk-enquiries.php](wp-rk-enquiries.php.md) · WordPress ke apne database mein reusable lead plugin.
- [wordpress/rk-royal/functions.php](wp-functions.php.md) · Theme stylesheet ko editor aur front end mein jodna.
- [wordpress/rk-royal/patterns/home.php](wp-home.php.md) · Reusable Gutenberg pattern.
- [wordpress/rk-royal/style.css](wp-style.css.md) · WordPress block theme ka independent style.
- [wordpress/rk-royal/theme.json](wp-theme.json.md) · Editor defaults.
- [wordpress/rk-royal/templates/front-page.html](wp-front-page.html.md) · Homepage block template.
- [wordpress/rk-royal/templates/index.html](wp-index.html.md) · Archive aur fallback page.
- [wordpress/rk-royal/templates/singular.html](wp-singular.html.md) · Individual post ya page.
