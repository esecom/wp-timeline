<?php
/**
 * Timeline station – frontend output.
 *
 * @package ESEcom\Timeline
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered inner blocks (text of the station).
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$esecom_timeline_level = (int) ( $block->context['esecom-timeline/titleLevel'] ?? 3 );
$esecom_timeline_level = $esecom_timeline_level >= 2 && $esecom_timeline_level <= 6 ? $esecom_timeline_level : 3;

$esecom_timeline_image = '';
if ( ! empty( $attributes['imageId'] ) ) {
	$esecom_timeline_image = wp_get_attachment_image(
		(int) $attributes['imageId'],
		'large',
		false,
		array(
			'class'   => 'esecom-tl-station__img',
			'alt'     => $attributes['imageAlt'] ?? '',
			'loading' => 'lazy',
		)
	);
}
if ( '' === $esecom_timeline_image && ! empty( $attributes['imageUrl'] ) ) {
	$esecom_timeline_image = sprintf(
		'<img class="esecom-tl-station__img" src="%1$s" alt="%2$s" loading="lazy">',
		esc_url( $attributes['imageUrl'] ),
		esc_attr( $attributes['imageAlt'] ?? '' )
	);
}

$esecom_timeline_year  = (string) ( $attributes['year'] ?? '' );
$esecom_timeline_title = (string) ( $attributes['title'] ?? '' );

$esecom_timeline_classes = 'esecom-tl-station' . ( $esecom_timeline_image ? ' has-image' : '' );
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => $esecom_timeline_classes ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="esecom-tl-station__meta">
		<?php if ( '' !== $esecom_timeline_year ) : ?>
			<p class="esecom-tl-station__year"><?php echo wp_kses_post( $esecom_timeline_year ); ?></p>
		<?php endif; ?>
		<?php if ( $esecom_timeline_image ) : ?>
			<figure class="esecom-tl-station__figure"><?php echo $esecom_timeline_image; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above. ?></figure>
		<?php endif; ?>
	</div>
	<div class="esecom-tl-station__body">
		<?php if ( '' !== $esecom_timeline_title ) : ?>
			<?php printf( '<h%1$d class="esecom-tl-station__title">%2$s</h%1$d>', (int) $esecom_timeline_level, wp_kses_post( $esecom_timeline_title ) ); ?>
		<?php endif; ?>
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- rendered inner blocks. ?>
	</div>
</div>
