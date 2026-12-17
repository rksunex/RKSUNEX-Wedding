<?php
/**
 * Title: Wedding homepage
 * Slug: rk-royal/home
 */
defined('ABSPATH') || exit;
?>
<!-- wp:group {"className":"rk-top","layout":{"type":"flex","justifyContent":"space-between"}} -->
<div class="wp-block-group rk-top"><!-- wp:site-title {"level":0} /-->
<!-- wp:paragraph --><p><a href="#services">Services</a>　 <a href="#contact">Contact</a></p><!-- /wp:paragraph --></div>
<!-- /wp:group -->
<!-- wp:cover {"url":"<?php echo esc_url(get_theme_file_uri('images/couple.jpg')); ?>","dimRatio":0,"className":"rk-hero"} -->
<div class="wp-block-cover rk-hero"><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url(get_theme_file_uri('images/couple.jpg')); ?>" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-0 has-background-dim"></span><div class="wp-block-cover__inner-container">
<!-- wp:paragraph --><p>WEDDINGS · INDORE</p><!-- /wp:paragraph -->
<!-- wp:heading {"level":1} --><h1 class="wp-block-heading">Turn Possibility<br><em>Into Celebration</em></h1><!-- /wp:heading -->
<!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#contact">Plan Your Wedding →</a></div><!-- /wp:button --></div><!-- /wp:buttons -->
</div></div><!-- /wp:cover -->
<!-- wp:group {"className":"rk-area"} --><div id="services" class="wp-block-group rk-area">
<!-- wp:heading --><h2 class="wp-block-heading">Wedding <em>Services</em></h2><!-- /wp:heading -->
<!-- wp:columns --><div class="wp-block-columns">
<?php foreach (['mandap'=>'Mandap &amp; Décor','palace'=>'Venue Selection','mehndi'=>'Mehndi &amp; Rituals'] as $file=>$label) : ?>
<!-- wp:column --><div class="wp-block-column">
<!-- wp:image --><figure class="wp-block-image"><img src="<?php echo esc_url(get_theme_file_uri("images/$file.jpg")); ?>" alt=""/></figure><!-- /wp:image -->
<!-- wp:heading {"level":3} --><h3 class="wp-block-heading"><?php echo esc_html($label); ?></h3><!-- /wp:heading -->
</div><!-- /wp:column -->
<?php endforeach; ?>
</div><!-- /wp:columns --></div><!-- /wp:group -->
<!-- wp:group {"className":"rk-area"} --><div id="contact" class="wp-block-group rk-area">
<!-- wp:heading --><h2 class="wp-block-heading">Plan <em>Your Wedding</em></h2><!-- /wp:heading -->
<?php if (shortcode_exists('rk_enquiry')) : ?>
<!-- wp:rk/enquiry /-->
<?php else : ?>
<!-- wp:paragraph --><p>Online enquiries are currently closed.</p><!-- /wp:paragraph -->
<?php endif; ?>
</div><!-- /wp:group -->
