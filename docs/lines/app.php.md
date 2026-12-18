# app.php

Framework bootstrap aur route binding.

[Sab files](README.md) · [Source code](../../laravel/bootstrap/app.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/bootstrap/app.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/bootstrap/app.php#L2) | <code>use Illuminate\Foundation\Application;</code> | Laravel application builder. |
| [3](../../laravel/bootstrap/app.php#L3) | <code>use Illuminate\Foundation\Configuration\Middleware;</code> | Middleware callback ka type. |
| [4](../../laravel/bootstrap/app.php#L4) | <code>use Illuminate\Foundation\Configuration\Exceptions;</code> | Exception handler callback ka type. |
| [5](../../laravel/bootstrap/app.php#L5) | <code></code> | Do hisson ke beech padhne ka gap. |
| [6](../../laravel/bootstrap/app.php#L6) | <code>return Application::configure(basePath: dirname(__DIR__))</code> | Project ka root bootstrap ke parent se milta hai. |
| [7](../../laravel/bootstrap/app.php#L7) | <code>-&gt;withRouting(web: __DIR__.'/../routes/web.php', commands: __DIR__.'/../routes/console.php')</code> | Web URLs aur command definitions ki files select karo. |
| [8](../../laravel/bootstrap/app.php#L8) | <code>-&gt;withMiddleware(function (Middleware $middleware) {</code> | Default middleware pipeline load karo. |
| [9](../../laravel/bootstrap/app.php#L9) | <code>})</code> | Extra middleware abhi register nahi hua. |
| [10](../../laravel/bootstrap/app.php#L10) | <code>-&gt;withExceptions(function (Exceptions $exceptions) {})</code> | Default exceptions handling use karo. |
| [11](../../laravel/bootstrap/app.php#L11) | <code>-&gt;create();</code> | Builder se running application object return karo. |
