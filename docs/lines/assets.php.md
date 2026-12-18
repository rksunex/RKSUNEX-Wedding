# assets.php

Browser assets build ke baad Laravel mein kaise aate hain.

[Sab files](README.md) · [Source code](../../laravel/assets.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/assets.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../laravel/assets.php#L2) | <code>// Is command ko frontend build ke baad chalayein.</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [3](../../laravel/assets.php#L3) | <code>$root = __DIR__.'/../studio/public/';</code> | Current directory se sibling frontend path banao. |
| [4](../../laravel/assets.php#L4) | <code>foreach (['*.css','*.js','art/*'] as $glob) {</code> | Sirf CSS, JS aur art copy honge. HTML PHP se serve hota hai. |
| [5](../../laravel/assets.php#L5) | <code>foreach (glob($root.$glob) as $file) {</code> | PHP glob se matched files par loop karo. |
| [6](../../laravel/assets.php#L6) | <code>$target = __DIR__.'/public/'.substr($file,strlen($root));</code> | Relative path bachate hue destination nikalo. |
| [7](../../laravel/assets.php#L7) | <code>if (!is_dir(dirname($target))) mkdir(dirname($target),0755,true);</code> | Folder missing ho to parent directories bhi banao. |
| [8](../../laravel/assets.php#L8) | <code>if (!copy($file,$target)) exit(1);</code> | Copy fail hui to shell ko nonzero status do. |
| [9](../../laravel/assets.php#L9) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [10](../../laravel/assets.php#L10) | <code>}</code> | Andar ka block yahan poora hota hai. |
