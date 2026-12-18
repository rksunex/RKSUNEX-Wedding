# login.blade.php

Email login ki Blade view.

[Sab files](README.md) · [Source code](../../laravel/resources/views/login.blade.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/resources/views/login.blade.php#L1) | <code>&lt;!doctype html&gt;</code> | Browser HTML standards mode use karega. |
| [2](../../laravel/resources/views/login.blade.php#L2) | <code>&lt;html lang="en"&gt;&lt;head&gt;&lt;title&gt;Studio sign in&lt;/title&gt;</code> | Language aur browser title. |
| [3](../../laravel/resources/views/login.blade.php#L3) | <code>&lt;meta name="viewport" content="width=device-width,initial-scale=1"&gt;</code> | Mobile browser ko real viewport width use karni hai. |
| [4](../../laravel/resources/views/login.blade.php#L4) | <code>&lt;link rel="stylesheet" href="/royal.css"&gt;&lt;/head&gt;</code> | Shared CSS include karo. |
| [5](../../laravel/resources/views/login.blade.php#L5) | <code>&lt;body&gt;&lt;main class="space"&gt;</code> | Main section ko theme spacing do. |
| [6](../../laravel/resources/views/login.blade.php#L6) | <code>&lt;a class="brand" href="/"&gt;&lt;img src="/art/royal-rk.webp" alt=""&gt;RKSUNEX Wedding&lt;/a&gt;</code> | Login se bhi logo ke through home ja sakte hain. |
| [7](../../laravel/resources/views/login.blade.php#L7) | <code>&lt;h2&gt;Wedding &lt;i&gt;desk&lt;/i&gt;&lt;/h2&gt;</code> | Desk heading. |
| [8](../../laravel/resources/views/login.blade.php#L8) | <code>&lt;p&gt;Use the account issued by your planner.&lt;/p&gt;</code> | Account ka source batao. |
| [9](../../laravel/resources/views/login.blade.php#L9) | <code>&lt;form method="post" class="fields"&gt;</code> | Isi login URL ko POST karo. |
| [10](../../laravel/resources/views/login.blade.php#L10) | <code>@csrf</code> | Blade hidden CSRF token banata hai. |
| [11](../../laravel/resources/views/login.blade.php#L11) | <code>&lt;label&gt;Email&lt;input type="email" name="email" required&gt;&lt;/label&gt;</code> | Browser email format check karega. |
| [12](../../laravel/resources/views/login.blade.php#L12) | <code>&lt;label&gt;Password&lt;input type="password" name="password" required&gt;&lt;/label&gt;</code> | Password field typing mask karta hai. Production mein HTTPS zaroori hai. |
| [13](../../laravel/resources/views/login.blade.php#L13) | <code>&lt;button class="gold"&gt;Sign in&lt;/button&gt;</code> | Form submit karo. |
| [14](../../laravel/resources/views/login.blade.php#L14) | <code>@error('email')&lt;p&gt;{{ $message }}&lt;/p&gt;@enderror</code> | Validation message Blade escaped output mein dikhao. |
| [15](../../laravel/resources/views/login.blade.php#L15) | <code>&lt;/form&gt;&lt;p&gt;&lt;a href="/"&gt;Return home&lt;/a&gt;&lt;/p&gt;</code> | Form se bahar home link rakho. |
| [16](../../laravel/resources/views/login.blade.php#L16) | <code>&lt;/main&gt;&lt;/body&gt;&lt;/html&gt;</code> | Document band karo. |
