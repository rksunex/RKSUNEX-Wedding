# RKSUNEX Wedding

[Live website](https://rksunex-wedding.wavysugar65536.chatgpt.site) · [Wedding desk](https://rksunex-wedding.wavysugar65536.chatgpt.site/portal.html)

[Windows setup](docs/SETUP.md) · [PHP aur React ka flow](docs/LEARN.md) · [38 files ki line-by-line guide](docs/lines/README.md) · [Tests aur remaining work](docs/STATUS.md) · [Transparent logo PNG](brand/RKSUNEX-Wedding.png)

![Wedding inspiration, AI illustration](studio/public/art/vows.webp)

## Pehle kaunsi file padhein?

1. [config.js](studio/public/config.js) mein services, contact, packages aur photos ka data dekhein. Pehli practice ke liye local copy mein 75000 ko 80000 karke calculator ka total check karein.
2. [index.html](studio/public/index.html) mein `id="lead"` aur [wedding.js](studio/public/wedding.js) mein `form.onsubmit` milayein. Ye request ka starting point hai.
3. [Laravel routes](laravel/routes/web.php) mein POST /api/enquiry se [Studio.php](laravel/app/Studio.php) ke submit tak jayein. [Migration](laravel/database/migrations/2026_01_01_000001_create_studio.php) batati hai ki database mein kya store hoga.
4. [portal.jsx](studio/src/portal.jsx) mein neeche createRoot se Desk, api, Wedding aur Report tak padhein. Ye React ka source hai. Browser ki generated portal.js edit karne par naya build aapka change hata dega.
5. [royal.css](studio/public/royal.css), [motion.js](studio/src/motion.js) aur [desk.css](studio/public/desk.css) design aur animation ke liye hain.
6. [Live server](studio/server/worker.js) aur [tests](studio/tests.js) mein dekhein ki hosted version wahi requests kaise handle karta hai.

## Kya kahan chalta hai?

| Folder | Kaam | Storage aur login |
| --- | --- | --- |
| studio | Public website, React 19 desk, GSAP, Three.js aur hosted API | ChatGPT Sites par D1 aur ChatGPT sign-in |
| laravel | PHP 8.2+ aur Laravel 12 backend, isi frontend ke saath | Apna MySQL database aur email/password accounts |
| wordpress | Alag se reuse karne ke liye [block theme aur plugin](wordpress/README.md) | Apni WordPress installation |
| legacy | Purana offline demo, photos aur [tour video](legacy/tour.mp4) | Sirf preview |

Public site aur Laravel ke records alag hain. Ek mein kiya gaya change doosre database mein sync nahi hota. GitHub par code push karna hosted version publish nahi karta. Production secrets aur client data repository se bahar rakhein.
