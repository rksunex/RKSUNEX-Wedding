<!doctype html>
<html lang="en"><head><title>Studio sign in</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/royal.css"></head>
<body><main class="space">
<a class="brand" href="/"><img src="/art/royal-rk.webp" alt="">RKSUNEX Wedding</a>
<h2>Wedding <i>desk</i></h2>
<p>Use the account issued by your planner.</p>
<form method="post" class="fields">
@csrf
<label>Email<input type="email" name="email" required></label>
<label>Password<input type="password" name="password" required></label>
<button class="gold">Sign in</button>
@error('email')<p>{{ $message }}</p>@enderror
</form><p><a href="/">Return home</a></p>
</main></body></html>
