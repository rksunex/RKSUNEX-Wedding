# console.php

Command line par local account banana.

[Sab files](README.md) · [Source code](../../laravel/routes/console.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/routes/console.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/routes/console.php#L2) | <code>use Illuminate\Support\Facades\{Artisan,DB,Hash};</code> | Artisan command, DB query aur hashing ke Laravel facades import karo. |
| [3](../../laravel/routes/console.php#L3) | <code>use Illuminate\Support\Str;</code> | Str helper email case normalize karega. |
| [4](../../laravel/routes/console.php#L4) | <code></code> | Do hisson ke beech padhne ka gap. |
| [5](../../laravel/routes/console.php#L5) | <code>// Account sirf trusted server operator banata hai. Password terminal history mein nahi jaata.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [6](../../laravel/routes/console.php#L6) | <code>Artisan::command('studio:account {email} {--owner}', function () {</code> | Apni command studio:account register karo. Email required aur owner optional flag hai. |
| [7](../../laravel/routes/console.php#L7) | <code>$email = Str::lower(trim($this-&gt;argument('email')));</code> | Argument se spaces hatao aur lowercase karo. |
| [8](../../laravel/routes/console.php#L8) | <code>if (!filter_var($email, FILTER_VALIDATE_EMAIL) &#124;&#124; DB::table('accounts')-&gt;where('email',$email)-&gt;exists()) {</code> | PHP filter_var format dekhta hai, exists duplicate email rokta hai. |
| [9](../../laravel/routes/console.php#L9) | <code>$this-&gt;error('Email invalid or already registered.');</code> | Terminal par invalid input ka reason dikhao. |
| [10](../../laravel/routes/console.php#L10) | <code>return 1;</code> | Nonzero exit code failure batata hai. |
| [11](../../laravel/routes/console.php#L11) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [12](../../laravel/routes/console.php#L12) | <code>$secret = $this-&gt;secret('Choose a unique 12–72 byte password');</code> | Laravel secret prompt password ki typing chhupata hai. |
| [13](../../laravel/routes/console.php#L13) | <code>if (strlen($secret ?? '') &lt; 12 &#124;&#124; strlen($secret) &gt; 72) {</code> | PHP strlen bytes ginta hai. 12–72 byte range bcrypt ke liye rakhi hai. |
| [14](../../laravel/routes/console.php#L14) | <code>$this-&gt;error('Password length invalid.');</code> | Operator ko password limit samjhao. |
| [15](../../laravel/routes/console.php#L15) | <code>return 1;</code> | Account banaye bina niklo. |
| [16](../../laravel/routes/console.php#L16) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [17](../../laravel/routes/console.php#L17) | <code>DB::table('accounts')-&gt;insert(['email'=&gt;$email,'password'=&gt;Hash::make($secret),'owner'=&gt;$this-&gt;option('owner')]);</code> | Hash::make se hash aur CLI flag se role save karo. Secret public form se set nahi ho sakta. |
| [18](../../laravel/routes/console.php#L18) | <code>$this-&gt;info('Account ready.');</code> | Command successful hone ka message do. |
| [19](../../laravel/routes/console.php#L19) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
