# home.php

Reusable Gutenberg pattern.

[Sab files](README.md) · [Source code](../../wordpress/rk-royal/patterns/home.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../wordpress/rk-royal/patterns/home.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../wordpress/rk-royal/patterns/home.php#L2) | <code>/**</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [3](../../wordpress/rk-royal/patterns/home.php#L3) | <code>* Title: Wedding homepage</code> | Pattern title. |
| [4](../../wordpress/rk-royal/patterns/home.php#L4) | <code>* Slug: rk-royal/home</code> | Theme scoped unique slug. |
| [5](../../wordpress/rk-royal/patterns/home.php#L5) | <code>*/</code> | Header comment band. |
| [6](../../wordpress/rk-royal/patterns/home.php#L6) | <code>defined('ABSPATH') &#124;&#124; exit;</code> | Direct file invocation roko. |
| [7](../../wordpress/rk-royal/patterns/home.php#L7) | <code>?&gt;</code> | Ab seedha HTML output likh sakte hain. |
| [8](../../wordpress/rk-royal/patterns/home.php#L8) | <code>&lt;!-- wp:group {"className":"rk-top","layout":{"type":"flex","justifyContent":"space-between"}} --&gt;</code> | Flex header group. |
| [9](../../wordpress/rk-royal/patterns/home.php#L9) | <code>&lt;div class="wp-block-group rk-top"&gt;&lt;!-- wp:site-title {"level":0} /--&gt;</code> | Site title WordPress settings se aata hai. |
| [10](../../wordpress/rk-royal/patterns/home.php#L10) | <code>&lt;!-- wp:paragraph --&gt;&lt;p&gt;&lt;a href="#services"&gt;Services&lt;/a&gt;　 &lt;a href="#contact"&gt;Contact&lt;/a&gt;&lt;/p&gt;&lt;!-- /wp:paragraph --&gt;&lt;/div&gt;</code> | Section navigation. |
| [11](../../wordpress/rk-royal/patterns/home.php#L11) | <code>&lt;!-- /wp:group --&gt;</code> | Header group close. |
| [12](../../wordpress/rk-royal/patterns/home.php#L12) | <code>&lt;!-- wp:cover {"url":"&lt;?php echo esc_url(get_theme_file_uri('images/couple.jpg')); ?&gt;","dimRatio":0,"className":"rk-hero"} --&gt;</code> | Theme se escaped cover URL lo. |
| [13](../../wordpress/rk-royal/patterns/home.php#L13) | <code>&lt;div class="wp-block-cover rk-hero"&gt;&lt;img class="wp-block-cover__image-background" alt="" src="&lt;?php echo esc_url(get_theme_file_uri('images/couple.jpg')); ?&gt;" data-object-fit="cover"/&gt;&lt;span aria-hidden="true" class="wp-block-cover__background has-background-dim-0 has-background-dim"&gt;&lt;/span&gt;&lt;div class="wp-block-cover__inner-container"&gt;</code> | Cover ki image, shade aur inner container. |
| [14](../../wordpress/rk-royal/patterns/home.php#L14) | <code>&lt;!-- wp:paragraph --&gt;&lt;p&gt;WEDDINGS · INDORE&lt;/p&gt;&lt;!-- /wp:paragraph --&gt;</code> | City label. |
| [15](../../wordpress/rk-royal/patterns/home.php#L15) | <code>&lt;!-- wp:heading {"level":1} --&gt;&lt;h1 class="wp-block-heading"&gt;Turn Possibility&lt;br&gt;&lt;em&gt;Into Celebration&lt;/em&gt;&lt;/h1&gt;&lt;!-- /wp:heading --&gt;</code> | Tagline heading. |
| [16](../../wordpress/rk-royal/patterns/home.php#L16) | <code>&lt;!-- wp:buttons --&gt;&lt;div class="wp-block-buttons"&gt;&lt;!-- wp:button --&gt;&lt;div class="wp-block-button"&gt;&lt;a class="wp-block-button__link wp-element-button" href="#contact"&gt;Plan Your Wedding →&lt;/a&gt;&lt;/div&gt;&lt;!-- /wp:button --&gt;&lt;/div&gt;&lt;!-- /wp:buttons --&gt;</code> | Enquiry anchor action. |
| [17](../../wordpress/rk-royal/patterns/home.php#L17) | <code>&lt;/div&gt;&lt;/div&gt;&lt;!-- /wp:cover --&gt;</code> | Cover close. |
| [18](../../wordpress/rk-royal/patterns/home.php#L18) | <code>&lt;!-- wp:group {"className":"rk-area"} --&gt;&lt;div id="services" class="wp-block-group rk-area"&gt;</code> | Service group aur ID. |
| [19](../../wordpress/rk-royal/patterns/home.php#L19) | <code>&lt;!-- wp:heading --&gt;&lt;h2 class="wp-block-heading"&gt;Wedding &lt;em&gt;Services&lt;/em&gt;&lt;/h2&gt;&lt;!-- /wp:heading --&gt;</code> | Service title. |
| [20](../../wordpress/rk-royal/patterns/home.php#L20) | <code>&lt;!-- wp:columns --&gt;&lt;div class="wp-block-columns"&gt;</code> | Equal column block. |
| [21](../../wordpress/rk-royal/patterns/home.php#L21) | <code>&lt;?php foreach (['mandap'=&gt;'Mandap &amp;amp; Décor','palace'=&gt;'Venue Selection','mehndi'=&gt;'Mehndi &amp;amp; Rituals'] as $file=&gt;$label) : ?&gt;</code> | Photo aur label ke teen pairs par PHP loop. |
| [22](../../wordpress/rk-royal/patterns/home.php#L22) | <code>&lt;!-- wp:column --&gt;&lt;div class="wp-block-column"&gt;</code> | Ek card shuru. |
| [23](../../wordpress/rk-royal/patterns/home.php#L23) | <code>&lt;!-- wp:image --&gt;&lt;figure class="wp-block-image"&gt;&lt;img src="&lt;?php echo esc_url(get_theme_file_uri("images/$file.jpg")); ?&gt;" alt=""/&gt;&lt;/figure&gt;&lt;!-- /wp:image --&gt;</code> | Current image ka theme URL escape karo. |
| [24](../../wordpress/rk-royal/patterns/home.php#L24) | <code>&lt;!-- wp:heading {"level":3} --&gt;&lt;h3 class="wp-block-heading"&gt;&lt;?php echo esc_html($label); ?&gt;&lt;/h3&gt;&lt;!-- /wp:heading --&gt;</code> | Heading ka text escape karo. |
| [25](../../wordpress/rk-royal/patterns/home.php#L25) | <code>&lt;/div&gt;&lt;!-- /wp:column --&gt;</code> | Column close. |
| [26](../../wordpress/rk-royal/patterns/home.php#L26) | <code>&lt;?php endforeach; ?&gt;</code> | PHP loop complete. |
| [27](../../wordpress/rk-royal/patterns/home.php#L27) | <code>&lt;/div&gt;&lt;!-- /wp:columns --&gt;&lt;/div&gt;&lt;!-- /wp:group --&gt;</code> | Services block close. |
| [28](../../wordpress/rk-royal/patterns/home.php#L28) | <code>&lt;!-- wp:group {"className":"rk-area"} --&gt;&lt;div id="contact" class="wp-block-group rk-area"&gt;</code> | Contact group shuru. |
| [29](../../wordpress/rk-royal/patterns/home.php#L29) | <code>&lt;!-- wp:heading --&gt;&lt;h2 class="wp-block-heading"&gt;Plan &lt;em&gt;Your Wedding&lt;/em&gt;&lt;/h2&gt;&lt;!-- /wp:heading --&gt;</code> | Form heading. |
| [30](../../wordpress/rk-royal/patterns/home.php#L30) | <code>&lt;?php if (shortcode_exists('rk_enquiry')) : ?&gt;</code> | Plugin shortcode registered hai ya nahi dekho. |
| [31](../../wordpress/rk-royal/patterns/home.php#L31) | <code>&lt;!-- wp:rk/enquiry /--&gt;</code> | Plugin active ho to enquiry block insert karo. |
| [32](../../wordpress/rk-royal/patterns/home.php#L32) | <code>&lt;?php else : ?&gt;</code> | Fallback branch. |
| [33](../../wordpress/rk-royal/patterns/home.php#L33) | <code>&lt;!-- wp:paragraph --&gt;&lt;p&gt;Online enquiries are currently closed.&lt;/p&gt;&lt;!-- /wp:paragraph --&gt;</code> | Plugin missing ho to closed message do. |
| [34](../../wordpress/rk-royal/patterns/home.php#L34) | <code>&lt;?php endif; ?&gt;</code> | Condition khatam. |
| [35](../../wordpress/rk-royal/patterns/home.php#L35) | <code>&lt;/div&gt;&lt;!-- /wp:group --&gt;</code> | Contact group close. |
