# index.php

Web request ka entry point.

[Sab files](README.md) · [Source code](../../laravel/public/index.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/public/index.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/public/index.php#L2) | <code>// Sirf public folder ko web root banayein. .env aur PHP classes bahar rehni chahiye.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [3](../../laravel/public/index.php#L3) | <code>require __DIR__.'/../vendor/autoload.php';</code> | Composer se dependencies load karo. |
| [4](../../laravel/public/index.php#L4) | <code>$app = require __DIR__.'/../bootstrap/app.php';</code> | Bootstrap se configured application lo. |
| [5](../../laravel/public/index.php#L5) | <code>$app-&gt;handleRequest(Illuminate\Http\Request::capture());</code> | Request capture karke framework ko route, middleware aur response ka control do. |
