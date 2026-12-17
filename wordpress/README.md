# RK WordPress starter

Use a single-site WordPress 7.0+ installation and PHP 8.0+ (choose a supported release). On XAMPP start Apache and your database service. Install WordPress in htdocs/rksunex with its own database. Set the site title and time zone in Settings → General.

1. Copy rk-enquiries into wp-content/plugins and activate RK Enquiries first.
2. Copy rk-royal into wp-content/themes and activate RK Royal. Alternatively upload each separate ZIP through the corresponding Add New screen.
3. Open Appearance → Editor → Templates → Front Page. Replace sample images and edit headings and buttons. Saved template edits override updates to the theme files.
4. Submit a fictional enquiry with a future date. Check Dashboard → Enquiries as administrator.
5. For other themes insert [rk_enquiry] in a Shortcode block. The plugin retains records in the site-specific rk_enquiries table even after removal. Back up and manage retention separately.

For PHP practice trace add_shortcode → admin_post_nopriv_rk_submit → submit → $wpdb->insert → inbox in rk-enquiries.php. Try adding a city field locally and plan how to migrate existing tables before deploying.

Prototype with generated sample images. Before collecting real leads add your privacy notice, retention and deletion workflow, HTTPS, spam protection and backups. Exclude forms from stale page caching. Never commit wp-config.php or customer data. No email dispatch, bookings, payments or Laravel integration yet.
