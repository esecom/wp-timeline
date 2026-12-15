<?php
kses_remove_filters();
$img = array();
foreach ( array( 'roesterei', 'rohkaffee', 'cafe', 'kurs', 'buero' ) as $n ) {
	$ex = get_posts( array( 'post_type' => 'attachment', 'name' => 'tl-' . $n, 'numberposts' => 1, 'post_status' => 'any' ) );
	if ( $ex ) { $img[ $n ] = $ex[0]->ID; continue; }
	$tmp = wp_tempnam(); copy( ABSPATH . "tl-src/$n.jpg", $tmp );
	$id = media_handle_sideload( array( 'name' => "tl-$n.jpg", 'tmp_name' => $tmp ), 0, null, array( 'post_name' => 'tl-' . $n ) );
	$img[ $n ] = $id;
}
function st( $y, $t, $txt, $i = null, $alt = '' ) {
	$a = array( 'year' => $y, 'title' => $t );
	if ( $i ) { $a += array( 'imageId' => $i, 'imageUrl' => wp_get_attachment_image_url( $i, 'large' ), 'imageAlt' => $alt ); }
	return '<!-- wp:esecom-timeline/station ' . wp_json_encode( $a, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . " -->\n<!-- wp:paragraph -->\n<p>$txt</p>\n<!-- /wp:paragraph -->\n<!-- /wp:esecom-timeline/station -->\n";
}
$stations = array(
	st( '2019', 'The first roast', 'Two friends buy a used 15-kilo drum roaster and set it up in an empty workshop of a former coal mine. In autumn the online shop goes live. First year: 4 tonnes of coffee.', $img['roesterei'], 'The roastery workshop' ),
	st( '2020', 'Beans by cargo bike', 'Farmers’ markets close, the online shop grows overnight. We deliver locally by cargo bike, and the first colleagues join for shipping.' ),
	st( '2021', 'Straight from the farm', 'Our first green coffee comes directly from a cooperative in Colombia – paid fairly and with the farm’s name on the bag.', $img['rohkaffee'], 'Green and roasted coffee beans' ),
	st( '2022', 'Our own café', 'In the former pithead baths of a colliery we open our café. Espresso, cake and the first barista courses.', $img['cafe'], 'The café' ),
	st( '2023', 'Coffee for the office', 'Offices, canteens and restaurants now get their coffee by subscription, straight from the roastery.' ),
	st( '2024', 'The first apprentice', 'A second roaster arrives – used again, 15 kilos again, so batches stay small.', $img['kurs'], 'Barista course in the café' ),
	st( '2025', 'Heat that stays', 'Waste heat from the roasters now warms the workshop, and there are solar panels on the roof. Roasted this year: 38 tonnes.' ),
	st( '2026', 'Today', 'Fourteen people and an office dog, around 800 kilos of coffee a week – and the workshop still smells of freshly roasted beans every morning.', $img['buero'], 'The office' ),
);
function page( $slug, $title, $content ) {
	$ex = get_page_by_path( $slug );
	$id = wp_insert_post( array( 'ID' => $ex ? $ex->ID : 0, 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug, 'post_title' => $title, 'post_content' => $content ) );
	update_post_meta( $id, '_kad_post_title', 'hide' );
	update_post_meta( $id, '_kad_post_layout', 'normal' );
	update_post_meta( $id, '_kad_post_vertical_padding', 'hide' );
	update_post_meta( $id, '_kad_post_content_style', 'unboxed' );
	echo "$slug: $id\n";
}
$head = function ( $h, $p ) { return "<!-- wp:heading {\"textAlign\":\"center\"} -->\n<h2 class=\"wp-block-heading has-text-align-center\">$h</h2>\n<!-- /wp:heading -->\n<!-- wp:paragraph {\"align\":\"center\"} -->\n<p class=\"has-text-align-center\">$p</p>\n<!-- /wp:paragraph -->\n"; };
page( 'tl-glow', 'Our story', '<!-- wp:esecom-timeline/timeline {"align":"full"} -->' . "\n" . $head( 'Roasting since 2019', 'From a used roaster in an old mine to a team of fourteen.' ) . implode( '', $stations ) . '<!-- /wp:esecom-timeline/timeline -->' );
page( 'tl-light', 'Milestones', '<!-- wp:esecom-timeline/timeline {"layout":"left","className":"is-style-light"} -->' . "\n" . $head( 'Milestones', 'What happened when.' ) . implode( '', array_slice( $stations, 0, 5 ) ) . '<!-- /wp:esecom-timeline/timeline -->' );
page( 'tl-minimal', 'History', '<!-- wp:esecom-timeline/timeline {"className":"is-style-minimal"} -->' . "\n" . implode( '', array_slice( $stations, 1, 5 ) ) . '<!-- /wp:esecom-timeline/timeline -->' );
