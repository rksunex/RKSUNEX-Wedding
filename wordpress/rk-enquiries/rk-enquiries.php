<?php
/**
 * Plugin Name: RK Enquiries
 * Description: Private event leads. Add [rk_enquiry] to any page.
 * Version: 0.1.0
 * Requires PHP: 8.0
 * License: GPL-2.0-or-later
 */
namespace RKSunex\Enquiries;
defined('ABSPATH') || exit;

function table_name() {
    global $wpdb;
    return $wpdb->prefix . 'rk_enquiries';
}

register_activation_hook(__FILE__, function () {
    global $wpdb;
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';
    dbDelta('CREATE TABLE ' . table_name() . " (
        id bigint unsigned NOT NULL AUTO_INCREMENT,
        client varchar(100) NOT NULL,
        phone varchar(16) NOT NULL,
        event_date date NOT NULL,
        created datetime NOT NULL,
        PRIMARY KEY  (id)
    ) " . $wpdb->get_charset_collate() . ';');
});

add_shortcode('rk_enquiry', function () {
    ob_start();
    if (isset($_GET['rk_saved']) && '1' === $_GET['rk_saved']) {
        echo '<p role="status">Thank you. Your enquiry has been recorded.</p>';
    }
    ?>
    <form class="rk-form" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
        <input type="hidden" name="action" value="rk_submit">
        <?php wp_nonce_field('rk_submit', 'rk_token'); ?>
        <p><label>Your name<br><input name="client" maxlength="100" required autocomplete="name"></label></p>
        <p><label>Phone number<br><input type="tel" name="phone" maxlength="24" required autocomplete="tel"></label></p>
        <p><label>Event date<br><input type="date" name="event_date" required min="<?php echo esc_attr(wp_date('Y-m-d')); ?>"></label></p>
        <label hidden>Leave blank<input name="rk_fax" tabindex="-1" autocomplete="off"></label>
        <p><label><input type="checkbox" name="consent" value="yes" required> I agree to be contacted about my event.</label></p>
        <button type="submit" class="wp-element-button">Send enquiry →</button>
    </form>
    <?php
    return ob_get_clean();
});

function field($key) {
    return is_string($_POST[$key] ?? null) ? sanitize_text_field(wp_unslash($_POST[$key])) : '';
}

function submit() {
    global $wpdb;
    check_admin_referer('rk_submit', 'rk_token');
    $client = field('client');
    $phone = preg_replace('/[ ()-]/', '', field('phone'));
    $date = field('event_date');
    $parsed = \DateTimeImmutable::createFromFormat('!Y-m-d', $date);
    if (!$client || strlen($client) > 100 || !preg_match('/^\+?[0-9]{8,15}$/D', $phone)
        || !$parsed || $parsed->format('Y-m-d') !== $date || $date < wp_date('Y-m-d')
        || field('consent') !== 'yes' || field('rk_fax') !== '') {
        wp_die('Check the name, phone (8–15 digits), event date and consent.', '', ['response'=>400,'back_link'=>true]);
    }
    $key = 'rk_limit_' . wp_hash($_SERVER['REMOTE_ADDR'] ?? '');
    $count = (int) get_transient($key);
    if ($count >= 5) {
        wp_die('Please try again in a minute.', '', ['response'=>429]);
    }
    $saved = $wpdb->insert(table_name(), [
        'client'=>$client, 'phone'=>$phone, 'event_date'=>$date, 'created'=>current_time('mysql')
    ]);
    if (!$saved) {
        wp_die('Unable to save your enquiry. Please try again later.', '', ['response'=>500]);
    }
    set_transient($key, $count + 1, MINUTE_IN_SECONDS);
    wp_safe_redirect(add_query_arg('rk_saved', '1', wp_get_referer() ?: home_url('/')) . '#contact', 303);
    exit;
}
foreach (['admin_post_nopriv_rk_submit','admin_post_rk_submit'] as $hook) {
    add_action($hook, __NAMESPACE__ . '\\submit');
}

add_action('admin_menu', function () {
    add_menu_page('Enquiries', 'Enquiries', 'manage_options', 'rk-enquiries', __NAMESPACE__ . '\\inbox', 'dashicons-email');
});

function inbox() {
    global $wpdb;
    if (!current_user_can('manage_options')) wp_die('Access denied.');
    $table = table_name();
    $page = max(1, absint($_GET['paged'] ?? 1));
    $rows = $wpdb->get_results($wpdb->prepare("SELECT * FROM $table ORDER BY id DESC LIMIT 20 OFFSET %d", 20*($page-1)));
    echo '<div class="wrap"><h1>Enquiries</h1><table class="widefat striped"><thead><tr><th>Name</th><th>Phone</th><th>Event date</th><th>Received</th></tr></thead><tbody>';
    foreach ($rows as $row) {
        echo '<tr>';
        foreach (['client','phone','event_date','created'] as $column) echo '<td>' . esc_html($row->$column) . '</td>';
        echo '</tr>';
    }
    if (!$rows) echo '<tr><td colspan="4">No enquiries yet.</td></tr>';
    echo '</tbody></table>';
    echo wp_kses_post(paginate_links(['current'=>$page, 'total'=>ceil($wpdb->get_var("SELECT COUNT(*) FROM $table")/20)]));
    echo '</div>';
}

add_action('init', function () {
    register_block_type('rk/enquiry', [
        'api_version'=>3,
        'title'=>'Event enquiry',
        'category'=>'widgets',
        'supports'=>['autoRegister'=>true],
        'render_callback'=>static fn() => do_shortcode('[rk_enquiry]'),
    ]);
});
