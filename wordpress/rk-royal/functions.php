<?php
defined('ABSPATH') || exit;
add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('rk-royal', get_stylesheet_uri(), [], wp_get_theme()->get('Version'));
});
add_action('after_setup_theme', function () {
    add_editor_style('style.css');
});
