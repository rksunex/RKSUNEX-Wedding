# rk-enquiries.php

WordPress ke apne database mein reusable lead plugin.

[Sab files](README.md) · [Source code](../../wordpress/rk-enquiries/rk-enquiries.php)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../wordpress/rk-enquiries/rk-enquiries.php#L1) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [2](../../wordpress/rk-enquiries/rk-enquiries.php#L2) | <code>/**</code> | Developer note hai. Iska alag runtime action nahi hai. |
| [3](../../wordpress/rk-enquiries/rk-enquiries.php#L3) | <code>* Plugin Name: RK Enquiries</code> | Dashboard mein plugin ka naam. |
| [4](../../wordpress/rk-enquiries/rk-enquiries.php#L4) | <code>* Description: Private event leads. Add [rk_enquiry] to any page.</code> | Purpose aur shortcode syntax. |
| [5](../../wordpress/rk-enquiries/rk-enquiries.php#L5) | <code>* Version: 0.1.0</code> | Plugin release version. |
| [6](../../wordpress/rk-enquiries/rk-enquiries.php#L6) | <code>* Requires PHP: 8.0</code> | Minimum PHP. |
| [7](../../wordpress/rk-enquiries/rk-enquiries.php#L7) | <code>* License: GPL-2.0-or-later</code> | Distribution licence. |
| [8](../../wordpress/rk-enquiries/rk-enquiries.php#L8) | <code>*/</code> | Metadata comment band. |
| [9](../../wordpress/rk-enquiries/rk-enquiries.php#L9) | <code>namespace RKSunex\Enquiries;</code> | Apne functions ko doosre plugins ke naam se alag rakho. |
| [10](../../wordpress/rk-enquiries/rk-enquiries.php#L10) | <code>defined('ABSPATH') &#124;&#124; exit;</code> | WordPress bootstrap ke bahar direct access roko. |
| [11](../../wordpress/rk-enquiries/rk-enquiries.php#L11) | <code></code> | Do hisson ke beech padhne ka gap. |
| [12](../../wordpress/rk-enquiries/rk-enquiries.php#L12) | <code>function table_name() {</code> | Table name banane ka apna helper. |
| [13](../../wordpress/rk-enquiries/rk-enquiries.php#L13) | <code>global $wpdb;</code> | PHP global se WordPress ka existing database object lo. |
| [14](../../wordpress/rk-enquiries/rk-enquiries.php#L14) | <code>return $wpdb-&gt;prefix . 'rk_enquiries';</code> | Installation prefix ka respect karke table path do. |
| [15](../../wordpress/rk-enquiries/rk-enquiries.php#L15) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [16](../../wordpress/rk-enquiries/rk-enquiries.php#L16) | <code></code> | Do hisson ke beech padhne ka gap. |
| [17](../../wordpress/rk-enquiries/rk-enquiries.php#L17) | <code>register_activation_hook(__FILE__, function () {</code> | Activation hook par setup sirf tab chalta hai jab plugin activate ho. |
| [18](../../wordpress/rk-enquiries/rk-enquiries.php#L18) | <code>global $wpdb;</code> | Activation callback ko bhi global DB object chahiye. |
| [19](../../wordpress/rk-enquiries/rk-enquiries.php#L19) | <code>require_once ABSPATH . 'wp-admin/includes/upgrade.php';</code> | dbDelta ki definition include karo. |
| [20](../../wordpress/rk-enquiries/rk-enquiries.php#L20) | <code>dbDelta('CREATE TABLE ' . table_name() . " (</code> | WordPress schema helper se table create ya update karo. |
| [21](../../wordpress/rk-enquiries/rk-enquiries.php#L21) | <code>id bigint unsigned NOT NULL AUTO_INCREMENT,</code> | Number auto-increment hota hai. |
| [22](../../wordpress/rk-enquiries/rk-enquiries.php#L22) | <code>client varchar(100) NOT NULL,</code> | Client name column. |
| [23](../../wordpress/rk-enquiries/rk-enquiries.php#L23) | <code>phone varchar(16) NOT NULL,</code> | Normalised phone text hai. |
| [24](../../wordpress/rk-enquiries/rk-enquiries.php#L24) | <code>event_date date NOT NULL,</code> | Event date alag store hoti hai. |
| [25](../../wordpress/rk-enquiries/rk-enquiries.php#L25) | <code>created datetime NOT NULL,</code> | Creation timestamp local site time mein. |
| [26](../../wordpress/rk-enquiries/rk-enquiries.php#L26) | <code>PRIMARY KEY  (id)</code> | Record ki unique primary key. |
| [27](../../wordpress/rk-enquiries/rk-enquiries.php#L27) | <code>) " . $wpdb-&gt;get_charset_collate() . ';');</code> | WordPress charset aur collation use karo. |
| [28](../../wordpress/rk-enquiries/rk-enquiries.php#L28) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [29](../../wordpress/rk-enquiries/rk-enquiries.php#L29) | <code></code> | Do hisson ke beech padhne ka gap. |
| [30](../../wordpress/rk-enquiries/rk-enquiries.php#L30) | <code>add_shortcode('rk_enquiry', function () {</code> | Apna shortcode register karo. |
| [31](../../wordpress/rk-enquiries/rk-enquiries.php#L31) | <code>ob_start();</code> | Output buffer temporary HTML collect karta hai. |
| [32](../../wordpress/rk-enquiries/rk-enquiries.php#L32) | <code>if (isset($_GET['rk_saved']) &amp;&amp; '1' === $_GET['rk_saved']) {</code> | GET flag pehle isset se check hota hai phir strict comparison. Ye sirf UI indication hai. |
| [33](../../wordpress/rk-enquiries/rk-enquiries.php#L33) | <code>echo '&lt;p role="status"&gt;Thank you. Your enquiry has been recorded.&lt;/p&gt;';</code> | Success notice render karo. |
| [34](../../wordpress/rk-enquiries/rk-enquiries.php#L34) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [35](../../wordpress/rk-enquiries/rk-enquiries.php#L35) | <code>?&gt;</code> | Ab seedha HTML output likh sakte hain. |
| [36](../../wordpress/rk-enquiries/rk-enquiries.php#L36) | <code>&lt;form class="rk-form" method="post" action="&lt;?php echo esc_url(admin_url('admin-post.php')); ?&gt;"&gt;</code> | Form ko escaped WordPress handler URL par POST karo. |
| [37](../../wordpress/rk-enquiries/rk-enquiries.php#L37) | <code>&lt;input type="hidden" name="action" value="rk_submit"&gt;</code> | Action naam sahi hook select karega. |
| [38](../../wordpress/rk-enquiries/rk-enquiries.php#L38) | <code>&lt;?php wp_nonce_field('rk_submit', 'rk_token'); ?&gt;</code> | WordPress nonce field banao. |
| [39](../../wordpress/rk-enquiries/rk-enquiries.php#L39) | <code>&lt;p&gt;&lt;label&gt;Your name&lt;br&gt;&lt;input name="client" maxlength="100" required autocomplete="name"&gt;&lt;/label&gt;&lt;/p&gt;</code> | Naam aur maximum length. |
| [40](../../wordpress/rk-enquiries/rk-enquiries.php#L40) | <code>&lt;p&gt;&lt;label&gt;Phone number&lt;br&gt;&lt;input type="tel" name="phone" maxlength="24" required autocomplete="tel"&gt;&lt;/label&gt;&lt;/p&gt;</code> | Phone input aur autofill. |
| [41](../../wordpress/rk-enquiries/rk-enquiries.php#L41) | <code>&lt;p&gt;&lt;label&gt;Event date&lt;br&gt;&lt;input type="date" name="event_date" required min="&lt;?php echo esc_attr(wp_date('Y-m-d')); ?&gt;"&gt;&lt;/label&gt;&lt;/p&gt;</code> | Site ki current date ko input min mein safely daalo. |
| [42](../../wordpress/rk-enquiries/rk-enquiries.php#L42) | <code>&lt;label hidden&gt;Leave blank&lt;input name="rk_fax" tabindex="-1" autocomplete="off"&gt;&lt;/label&gt;</code> | Hidden spam trap. |
| [43](../../wordpress/rk-enquiries/rk-enquiries.php#L43) | <code>&lt;p&gt;&lt;label&gt;&lt;input type="checkbox" name="consent" value="yes" required&gt; I agree to be contacted about my event.&lt;/label&gt;&lt;/p&gt;</code> | Consent checkbox required. |
| [44](../../wordpress/rk-enquiries/rk-enquiries.php#L44) | <code>&lt;button type="submit" class="wp-element-button"&gt;Send enquiry →&lt;/button&gt;</code> | Submit button. |
| [45](../../wordpress/rk-enquiries/rk-enquiries.php#L45) | <code>&lt;/form&gt;</code> | In controls ka form yahan band hota hai. |
| [46](../../wordpress/rk-enquiries/rk-enquiries.php#L46) | <code>&lt;?php</code> | PHP interpreter ke liye code shuru hota hai. |
| [47](../../wordpress/rk-enquiries/rk-enquiries.php#L47) | <code>return ob_get_clean();</code> | Buffer ka HTML shortcode result ke roop mein wapas do. |
| [48](../../wordpress/rk-enquiries/rk-enquiries.php#L48) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [49](../../wordpress/rk-enquiries/rk-enquiries.php#L49) | <code></code> | Do hisson ke beech padhne ka gap. |
| [50](../../wordpress/rk-enquiries/rk-enquiries.php#L50) | <code>function field($key) {</code> | Apna field helper ek key leta hai. |
| [51](../../wordpress/rk-enquiries/rk-enquiries.php#L51) | <code>return is_string($_POST[$key] ?? null) ? sanitize_text_field(wp_unslash($_POST[$key])) : '';</code> | POST scalar ko unslash aur sanitize karo, missing ya array ko blank do. |
| [52](../../wordpress/rk-enquiries/rk-enquiries.php#L52) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [53](../../wordpress/rk-enquiries/rk-enquiries.php#L53) | <code></code> | Do hisson ke beech padhne ka gap. |
| [54](../../wordpress/rk-enquiries/rk-enquiries.php#L54) | <code>function submit() {</code> | Apna submit callback. |
| [55](../../wordpress/rk-enquiries/rk-enquiries.php#L55) | <code>global $wpdb;</code> | DB connection ko global scope se lo. |
| [56](../../wordpress/rk-enquiries/rk-enquiries.php#L56) | <code>check_admin_referer('rk_submit', 'rk_token');</code> | Nonce verify karo. |
| [57](../../wordpress/rk-enquiries/rk-enquiries.php#L57) | <code>$client = field('client');</code> | Sanitized client naam lo. |
| [58](../../wordpress/rk-enquiries/rk-enquiries.php#L58) | <code>$phone = preg_replace('/[ ()-]/', '', field('phone'));</code> | Phone se formatting hatao. |
| [59](../../wordpress/rk-enquiries/rk-enquiries.php#L59) | <code>$date = field('event_date');</code> | Date input padho. |
| [60](../../wordpress/rk-enquiries/rk-enquiries.php#L60) | <code>$parsed = \DateTimeImmutable::createFromFormat('!Y-m-d', $date);</code> | PHP DateTimeImmutable expected format parse karta hai. |
| [61](../../wordpress/rk-enquiries/rk-enquiries.php#L61) | <code>if (!$client &#124;&#124; strlen($client) &gt; 100 &#124;&#124; !preg_match('/^\+?[0-9]{8,15}$/D', $phone)</code> | Name aur phone ki conditions check karo. |
| [62](../../wordpress/rk-enquiries/rk-enquiries.php#L62) | <code>&#124;&#124; !$parsed &#124;&#124; $parsed-&gt;format('Y-m-d') !== $date &#124;&#124; $date &lt; wp_date('Y-m-d')</code> | Round trip aur date floor check karo. |
| [63](../../wordpress/rk-enquiries/rk-enquiries.php#L63) | <code>&#124;&#124; field('consent') !== 'yes' &#124;&#124; field('rk_fax') !== '') {</code> | Consent missing ya spam trap filled to reject. |
| [64](../../wordpress/rk-enquiries/rk-enquiries.php#L64) | <code>wp_die('Check the name, phone (8–15 digits), event date and consent.', '', ['response'=&gt;400,'back_link'=&gt;true]);</code> | Validation failure mein 400 aur back link do. |
| [65](../../wordpress/rk-enquiries/rk-enquiries.php#L65) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [66](../../wordpress/rk-enquiries/rk-enquiries.php#L66) | <code>$key = 'rk_limit_' . wp_hash($_SERVER['REMOTE_ADDR'] ?? '');</code> | Server IP ke hash se rate-limit key banao. |
| [67](../../wordpress/rk-enquiries/rk-enquiries.php#L67) | <code>$count = (int) get_transient($key);</code> | Transient counter padho, missing par integer zero banta hai. |
| [68](../../wordpress/rk-enquiries/rk-enquiries.php#L68) | <code>if ($count &gt;= 5) {</code> | Paanch successful saves ke baad block karo. |
| [69](../../wordpress/rk-enquiries/rk-enquiries.php#L69) | <code>wp_die('Please try again in a minute.', '', ['response'=&gt;429]);</code> | Too many requests response do. |
| [70](../../wordpress/rk-enquiries/rk-enquiries.php#L70) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [71](../../wordpress/rk-enquiries/rk-enquiries.php#L71) | <code>$saved = $wpdb-&gt;insert(table_name(), [</code> | WordPress insert helper ko table aur data do. |
| [72](../../wordpress/rk-enquiries/rk-enquiries.php#L72) | <code>'client'=&gt;$client, 'phone'=&gt;$phone, 'event_date'=&gt;$date, 'created'=&gt;current_time('mysql')</code> | Sirf allowed columns aur site ka timestamp insert karo. |
| [73](../../wordpress/rk-enquiries/rk-enquiries.php#L73) | <code>]);</code> | Array aur usko lene wali call poori hoti hai. |
| [74](../../wordpress/rk-enquiries/rk-enquiries.php#L74) | <code>if (!$saved) {</code> | Database failure detect karo. |
| [75](../../wordpress/rk-enquiries/rk-enquiries.php#L75) | <code>wp_die('Unable to save your enquiry. Please try again later.', '', ['response'=&gt;500]);</code> | Public message mein database details mat dikhao. |
| [76](../../wordpress/rk-enquiries/rk-enquiries.php#L76) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [77](../../wordpress/rk-enquiries/rk-enquiries.php#L77) | <code>set_transient($key, $count + 1, MINUTE_IN_SECONDS);</code> | Successful save par counter ko ek minute ke expiry ke saath rakho. |
| [78](../../wordpress/rk-enquiries/rk-enquiries.php#L78) | <code>wp_safe_redirect(add_query_arg('rk_saved', '1', wp_get_referer() ?: home_url('/')) . '#contact', 303);</code> | 303 redirect refresh par duplicate post ko rokta hai. Safe URL se contact par jao. |
| [79](../../wordpress/rk-enquiries/rk-enquiries.php#L79) | <code>exit;</code> | PHP execution roko taaki redirect ke baad koi aur output na aaye. |
| [80](../../wordpress/rk-enquiries/rk-enquiries.php#L80) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [81](../../wordpress/rk-enquiries/rk-enquiries.php#L81) | <code>foreach (['admin_post_nopriv_rk_submit','admin_post_rk_submit'] as $hook) {</code> | Logged-out aur signed-in dono hooks par loop karo. |
| [82](../../wordpress/rk-enquiries/rk-enquiries.php#L82) | <code>add_action($hook, __NAMESPACE__ . '\\submit');</code> | Namespaced submit callback ko dono mein register karo. |
| [83](../../wordpress/rk-enquiries/rk-enquiries.php#L83) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [84](../../wordpress/rk-enquiries/rk-enquiries.php#L84) | <code></code> | Do hisson ke beech padhne ka gap. |
| [85](../../wordpress/rk-enquiries/rk-enquiries.php#L85) | <code>add_action('admin_menu', function () {</code> | Admin menu load event. |
| [86](../../wordpress/rk-enquiries/rk-enquiries.php#L86) | <code>add_menu_page('Enquiries', 'Enquiries', 'manage_options', 'rk-enquiries', __NAMESPACE__ . '\\inbox', 'dashicons-email');</code> | Manage options capability wale users ko Enquiries page dikhao. |
| [87](../../wordpress/rk-enquiries/rk-enquiries.php#L87) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
| [88](../../wordpress/rk-enquiries/rk-enquiries.php#L88) | <code></code> | Do hisson ke beech padhne ka gap. |
| [89](../../wordpress/rk-enquiries/rk-enquiries.php#L89) | <code>function inbox() {</code> | Apna private inbox renderer. |
| [90](../../wordpress/rk-enquiries/rk-enquiries.php#L90) | <code>global $wpdb;</code> | WordPress database object access karo. |
| [91](../../wordpress/rk-enquiries/rk-enquiries.php#L91) | <code>if (!current_user_can('manage_options')) wp_die('Access denied.');</code> | Direct URL par bhi capability check lagao. |
| [92](../../wordpress/rk-enquiries/rk-enquiries.php#L92) | <code>$table = table_name();</code> | Apne trusted helper se table name lo. |
| [93](../../wordpress/rk-enquiries/rk-enquiries.php#L93) | <code>$page = max(1, absint($_GET['paged'] ?? 1));</code> | GET page ko positive integer mein normalise karo. |
| [94](../../wordpress/rk-enquiries/rk-enquiries.php#L94) | <code>$rows = $wpdb-&gt;get_results($wpdb-&gt;prepare("SELECT * FROM $table ORDER BY id DESC LIMIT 20 OFFSET %d", 20*($page-1)));</code> | 20 records ki latest list. Numeric offset prepared placeholder mein bind karo. |
| [95](../../wordpress/rk-enquiries/rk-enquiries.php#L95) | <code>echo '&lt;div class="wrap"&gt;&lt;h1&gt;Enquiries&lt;/h1&gt;&lt;table class="widefat striped"&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;&lt;th&gt;Phone&lt;/th&gt;&lt;th&gt;Event date&lt;/th&gt;&lt;th&gt;Received&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;';</code> | Admin table heading render karo. |
| [96](../../wordpress/rk-enquiries/rk-enquiries.php#L96) | <code>foreach ($rows as $row) {</code> | Har record ko ek row do. |
| [97](../../wordpress/rk-enquiries/rk-enquiries.php#L97) | <code>echo '&lt;tr&gt;';</code> | Row start karo. |
| [98](../../wordpress/rk-enquiries/rk-enquiries.php#L98) | <code>foreach (['client','phone','event_date','created'] as $column) echo '&lt;td&gt;' . esc_html($row-&gt;$column) . '&lt;/td&gt;';</code> | Har database field escape karo taaki submitted HTML execute na ho. |
| [99](../../wordpress/rk-enquiries/rk-enquiries.php#L99) | <code>echo '&lt;/tr&gt;';</code> | Row band karo. |
| [100](../../wordpress/rk-enquiries/rk-enquiries.php#L100) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [101](../../wordpress/rk-enquiries/rk-enquiries.php#L101) | <code>if (!$rows) echo '&lt;tr&gt;&lt;td colspan="4"&gt;No enquiries yet.&lt;/td&gt;&lt;/tr&gt;';</code> | Empty database ka message. |
| [102](../../wordpress/rk-enquiries/rk-enquiries.php#L102) | <code>echo '&lt;/tbody&gt;&lt;/table&gt;';</code> | Table complete. |
| [103](../../wordpress/rk-enquiries/rk-enquiries.php#L103) | <code>echo wp_kses_post(paginate_links(['current'=&gt;$page, 'total'=&gt;ceil($wpdb-&gt;get_var("SELECT COUNT(*) FROM $table")/20)]));</code> | Count se pages nikalo, WordPress pagination HTML ko allowlist se sanitize karo. |
| [104](../../wordpress/rk-enquiries/rk-enquiries.php#L104) | <code>echo '&lt;/div&gt;';</code> | Admin wrapper close. |
| [105](../../wordpress/rk-enquiries/rk-enquiries.php#L105) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [106](../../wordpress/rk-enquiries/rk-enquiries.php#L106) | <code></code> | Do hisson ke beech padhne ka gap. |
| [107](../../wordpress/rk-enquiries/rk-enquiries.php#L107) | <code>add_action('init', function () {</code> | WordPress init par block registration. |
| [108](../../wordpress/rk-enquiries/rk-enquiries.php#L108) | <code>register_block_type('rk/enquiry', [</code> | Unique block name do. |
| [109](../../wordpress/rk-enquiries/rk-enquiries.php#L109) | <code>'api_version'=&gt;3,</code> | Block API version. |
| [110](../../wordpress/rk-enquiries/rk-enquiries.php#L110) | <code>'title'=&gt;'Event enquiry',</code> | Editor mein visible label. |
| [111](../../wordpress/rk-enquiries/rk-enquiries.php#L111) | <code>'category'=&gt;'widgets',</code> | Widget category. |
| [112](../../wordpress/rk-enquiries/rk-enquiries.php#L112) | <code>'supports'=&gt;['autoRegister'=&gt;true],</code> | Supported editor mein automatic registration. |
| [113](../../wordpress/rk-enquiries/rk-enquiries.php#L113) | <code>'render_callback'=&gt;static fn() =&gt; do_shortcode('[rk_enquiry]'),</code> | Rendering ke liye existing shortcode reuse karo. |
| [114](../../wordpress/rk-enquiries/rk-enquiries.php#L114) | <code>]);</code> | Array aur usko lene wali call poori hoti hai. |
| [115](../../wordpress/rk-enquiries/rk-enquiries.php#L115) | <code>});</code> | Callback ka block aur usko lene wali call yahan band hote hain. |
