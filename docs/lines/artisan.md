# artisan

Terminal ka PHP entry point.

[Sab files](README.md) · [Source code](../../laravel/artisan)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/artisan#L1) | <code>#!/usr/bin/env php</code> | Unix par env PHP executable dhoondhta hai. |
| [2](../../laravel/artisan#L2) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [3](../../laravel/artisan#L3) | <code>require __DIR__.'/vendor/autoload.php';</code> | Composer autoloader include karo. |
| [4](../../laravel/artisan#L4) | <code>$app = require __DIR__.'/bootstrap/app.php';</code> | Application object lo. |
| [5](../../laravel/artisan#L5) | <code>exit($app-&gt;handleCommand(new Symfony\Component\Console\Input\ArgvInput()));</code> | Symfony ArgvInput terminal arguments padhta hai. Laravel command chalata hai aur exit result shell ko deta hai. |
