/* global IntersectionObserver */
/**
 * Fades stations in while scrolling. Without JavaScript or with reduced motion, everything stays visible.
 */
( () => {
	if (
		! ( 'IntersectionObserver' in window ) ||
		window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches
	) {
		return;
	}

	const observer = new IntersectionObserver(
		( entries ) => {
			entries.forEach( ( entry ) => {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'is-visible' );
					observer.unobserve( entry.target );
				}
			} );
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);

	document
		.querySelectorAll( '.esecom-tl--animate' )
		.forEach( ( timeline ) => {
			timeline.classList.add( 'is-animated' );
			timeline
				.querySelectorAll( '.esecom-tl-station' )
				.forEach( ( station ) => observer.observe( station ) );
		} );
} )();
