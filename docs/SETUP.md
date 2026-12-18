# Windows 11 par RKSUNEX chalana

[Website](https://rksunex-wedding.wavysugar65536.chatgpt.site) abhi browser mein khul sakti hai. Neeche ke steps apni private development copy ke liye hain. Project folder AT ke andar rakh sakte hain. Installed PHP, Git aur Node apni existing jagah par rahenge.

## 1. CMD mein tools check karein

```bat
php -v
composer --version
git --version
node -v
npm -v
php -m
```

PHP 8.2+ aur Laravel 12 use kiya hai. Test machine par PHP 8.4 aur MySQL 8.4 use hue. PHP modules mein pdo_mysql, mbstring, openssl, fileinfo, tokenizer, DOM aur XML check karein. Node 24 recommended hai kyunki tests node:sqlite use karte hain. MySQL Server 8.x chahiye. Workbench sirf client hai. Herd ke saath PHP milta hai, MySQL chal raha hai ye alag check karein.

Agar borrowed laptop ki nayi CMD mein commands missing hain aur Herd aur VS Code default folders mein hain, neeche ki line **sirf us CMD session** ko paths deti hai.

```bat
set "PATH=%SystemRoot%\System32;%SystemRoot%;%USERPROFILE%\.config\herd\bin;%USERPROFILE%\.config\herd\bin\nvm;%ProgramFiles%\Git\cmd;%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\Microsoft VS Code\bin;%APPDATA%\npm;%PATH%"
```

User aur System Path ki purani entries dobara replace mat karein. Purana path-backup.txt combined value hai, usse original user aur machine entries alag pata nahi chalti. Permanent recovery ke liye laptop owner ke saath verified backup use karein. Is project ke liye registry badalni nahi padti.

## 2. GitHub se nayi working copy

```bat
cd /d "%USERPROFILE%\AT\RKSUNEX Wedding Dream Project"
git clone https://github.com/rksunex/RKSUNEX-Wedding.git website
cd website
code .
cd studio
npm ci
npm run build
npm test
```

`cd /d` drive aur directory badalta hai. `git clone` ek naya website folder banata hai, IMAGE aur Plan folders ko touch nahi karta. Agar clone pehle se hai to usmein `git status` dekhein. Clean branch ko `git pull --ff-only` se update kar sakte hain. `code .` current folder VS Code mein kholta hai. `npm ci` lockfile ke exact packages install karta hai, `build` React, motion aur Worker banata hai, `test` isolated DB par permissions aur asset files check karta hai.

## 3. Database

MySQL Workbench mein apni local development instance ke authorised admin connection par ek baar chalayein. Dono jagah neeche ka placeholder apne unique random password se badlein. Existing database ki jagah fresh dev schema lein.

```sql
CREATE DATABASE rksunex CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'rk_app'@'localhost' IDENTIFIED BY 'REPLACE_WITH_A_UNIQUE_SECRET';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES, DROP
    ON rksunex.* TO 'rk_app'@'localhost';
```

Local development mein migration ke liye schema permissions di hain. Production app user ko sirf necessary data operations dein aur migrations ke liye alag deployment user rakhein.

## 4. PHP backend

Ussi CMD mein studio se sibling laravel folder mein jayein.

```bat
cd ..\laravel
composer install
if not exist .env copy .env.example .env
code .env
```

Composer framework aur PHP dependencies install karta hai. Local .env mein `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=rksunex`, `DB_USERNAME=rk_app` rakhein, `DB_PASSWORD` mein actual password quotes mein save karein. GitHub par sirf blank example rakhein.

```bat
php artisan key:generate
php artisan migrate
php assets.php
php artisan studio:account owner@example.com --owner
php artisan serve --no-reload
```

- Key sirf nayi installation mein ek baar generate karein. Existing app key badalne se encrypted sessions invalidate ho sakte hain.
- Migrate se accounts, team aur weddings tables milti hain. Assets script compiled JS, CSS aur photos public folder mein copy karti hai.
- Example email ki jagah apna email dein. CLI alag se password maangta hai. Owner flag privileged hai. Staff aur clients ke liye `php artisan studio:account person@example.com` chalayein. Planner ko owner desk mein bhi usi email par add karein.
- Serve development HTTP server chalata hai. CMD khula rakhein. Browser address bar mein **http://127.0.0.1:8000/** ya terminal mein dikhaya port kholein. Login **http://127.0.0.1:8000/portal.html** par hai. `index.php` double-click karne se PHP execute nahi hota.
- Optional Herd mein `laravel` folder se `herd link rksunex` chalakar `http://rksunex.test` kholein. Web root `laravel/public` hi hona chahiye. Herd mein login cookie issue par APP_URL ko isi origin par set karein.
- PHP dependency file mein badlav ke baad Composer aur frontend edit ke baad studio mein `npm run build` phir laravel mein `php assets.php` chalayein. HTML controller seedha shared file se padhta hai.

## 5. Hosting aur security

Free hosted edition par [desk](https://rksunex-wedding.wavysugar65536.chatgpt.site/portal.html) se configured owner email ke ChatGPT account mein sign in karein. Hosted site D1 database aur Sites authentication use karti hai. Owner email hosting secret mein set hai. Login se pehle bheji guest enquiry baad mein customer dashboard se apne aap link nahi hoti. Worker ko kisi aise public server par mat chalayein jo client-supplied identity headers accept karta ho. Identity sirf verified platform gateway se aani chahiye.

PHP self-hosting mein studio aur laravel ko sibling folders rakhein. Verified HTTPS domain ki document root sirf `laravel/public` karein. Apache par mod_rewrite aur AllowOverride enable karein. Nginx par `try_files $uri $uri/ /index.php?$query_string` aur PHP-FPM configure karein. `APP_ENV=production`, `APP_DEBUG=false`, HTTPS APP_URL, `SESSION_SECURE_COOKIE=true` aur private database credentials server par set karein. Storage aur bootstrap/cache PHP process ko writable chahiye. Fresh secret key, `composer install --no-dev --optimize-autoloader`, frontend build, asset copy aur backup ke baad `php artisan migrate --force` use karein. Hosting par artisan serve expose mat karein. Production se pehle backup restore, access control, retention aur customer consent verify karein.

## Common errors

| Symptom | Check |
| --- | --- |
| Could not find driver | `php --ini` se loaded ini aur `php -m` mein pdo_mysql |
| 419 | Form purana tha ya session token badla. Same host par reload karein |
| 429 | Rate limit. Enquiry ke liye das minute, login ke liye ek minute baad retry karein |
| 409 | Kisi aur ne record update kiya. Apni unsaved notes copy karke latest record reload karein |
| CSS ya portal missing | Build, asset copy, document root aur browser Network tab mein status check karein |
| 500 | Private storage/logs/laravel.log dekhein. Secrets aur user data public issue mein paste na karein |

