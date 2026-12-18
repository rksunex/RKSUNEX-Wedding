# functions.php

Theme stylesheet ko editor aur front end mein jodna.

[Sab files](README.md) · [Source code](../../wordpress/rk-royal/functions.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../wordpress/rk-royal/functions.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../wordpress/rk-royal/functions.php#L2) | <code>defined('ABSPATH') &#124;&#124; exit;</code> | WordPress runtime required. |
| [3](../../wordpress/rk-royal/functions.php#L3) | <code>add_action('wp_enqueue_scripts', function () {</code> | Styles load event ka callback. |
| [4](../../wordpress/rk-royal/functions.php#L4) | <code>wp_enqueue_style('rk-royal', get_stylesheet_uri(), [], wp_get_theme()-&gt;get('Version'));</code> | Theme URI aur version ke saath CSS enqueue karo. |
| [5](../../wordpress/rk-royal/functions.php#L5) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [6](../../wordpress/rk-royal/functions.php#L6) | <code>add_action('after_setup_theme', function () {</code> | Theme ready hone par callback. |
| [7](../../wordpress/rk-royal/functions.php#L7) | <code>add_editor_style('style.css');</code> | Editor ko same style source do. |
| [8](../../wordpress/rk-royal/functions.php#L8) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
