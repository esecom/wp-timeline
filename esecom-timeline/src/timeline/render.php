<?php
/**
 * Timeline – frontend output. The stations come in as $content.
 *
 * @package ESEcom\Timeline
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered inner blocks.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$esecom_timeline_layout  = 'left' === ( $attributes['layout'] ?? '' ) ? 'left' : 'alternate';
$esecom_timeline_classes = array( 'esecom-tl', 'esecom-tl--' . $esecom_timeline_layout );

if ( ! empty( $attributes['animate'] ) ) {
	$esecom_timeline_classes[] = 'esecom-tl--animate';
}

$esecom_timeline_vars = '';
foreach ( array(
	'lineColor'   => '--esecom-tl-line',
	'accentColor' => '--esecom-tl-accent',
) as $esecom_timeline_attr => $esecom_timeline_var ) {
	$esecom_timeline_color = sanitize_hex_color( $attributes[ $esecom_timeline_attr ] ?? '' );
	if ( $esecom_timeline_color ) {
		$esecom_timeline_vars .= $esecom_timeline_var . ':' . $esecom_timeline_color . ';';
	}
}

$esecom_timeline_wrapper = get_block_wrapper_attributes(
	array_filter(
		array(
			'class' => implode( ' ', $esecom_timeline_classes ),
			'style' => $esecom_timeline_vars,
		)
	)
);

printf(
	'<div %1$s><div class="esecom-tl__list">%2$s</div></div>',
	$esecom_timeline_wrapper, // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by get_block_wrapper_attributes().
	$content // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- rendered inner blocks.
);
