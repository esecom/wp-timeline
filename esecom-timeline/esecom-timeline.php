<?php
/**
 * Plugin Name:       [ESeCom] Timeline
 * Plugin URI:        https://github.com/esecom/wp-timeline
 * Description:       Timeline block for company history, milestones and project steps: year, title, image and text per station, alternating or one-sided, with Glow, Light and Minimal styles.
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      8.1
 * Author:            ES eCommerce
 * Author URI:        https://es-ecommerce.de
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       esecom-timeline
 * Domain Path:       /languages
 *
 * Copyright (C) 2026 ES eCommerce – https://es-ecommerce.de
 * Contact / support: support@esecom.de
 *
 * @package ESEcom\Timeline
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ESECOM_TIMELINE_VERSION', '1.0.0' );
define( 'ESECOM_TIMELINE_DIR', plugin_dir_path( __FILE__ ) );

/**
 * Registers the blocks and their script translations.
 */
function esecom_timeline_register_blocks(): void {
	foreach ( array( 'timeline', 'station' ) as $block ) {
		$type = register_block_type( ESECOM_TIMELINE_DIR . 'build/' . $block );

		if ( $type && ! empty( $type->editor_script_handles ) ) {
			foreach ( $type->editor_script_handles as $handle ) {
				wp_set_script_translations( $handle, 'esecom-timeline', ESECOM_TIMELINE_DIR . 'languages' );
			}
		}
	}
}
add_action( 'init', 'esecom_timeline_register_blocks' );

/**
 * Loads the bundled translations (WordPress.org language packs take precedence).
 */
function esecom_timeline_load_textdomain(): void {
	load_plugin_textdomain( 'esecom-timeline', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'esecom_timeline_load_textdomain', 1 );
