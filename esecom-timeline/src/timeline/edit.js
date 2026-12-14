import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	PanelColorSettings,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';

const ALLOWED = [ 'esecom-timeline/station', 'core/heading', 'core/paragraph', 'core/buttons' ];

const TEMPLATE = [
	[ 'esecom-timeline/station', { year: '2019' } ],
	[ 'esecom-timeline/station', { year: '2022' } ],
	[ 'esecom-timeline/station', { year: '2026' } ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { layout, animate, titleLevel, lineColor, accentColor } = attributes;

	const style = {};
	if ( lineColor ) {
		style[ '--esecom-tl-line' ] = lineColor;
	}
	if ( accentColor ) {
		style[ '--esecom-tl-accent' ] = accentColor;
	}

	const blockProps = useBlockProps( {
		className: `esecom-tl esecom-tl--${ layout }`,
		style,
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'esecom-tl__list' },
		{ allowedBlocks: ALLOWED, template: TEMPLATE, templateInsertUpdatesSelection: false }
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'esecom-timeline' ) }>
					<SelectControl
						label={ __( 'Arrangement', 'esecom-timeline' ) }
						value={ layout }
						options={ [
							{ value: 'alternate', label: __( 'Alternating left and right', 'esecom-timeline' ) },
							{ value: 'left', label: __( 'Line on the left', 'esecom-timeline' ) },
						] }
						onChange={ ( value ) => setAttributes( { layout: value } ) }
						help={ __( 'On small screens the line is always on the left.', 'esecom-timeline' ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Heading level of the titles', 'esecom-timeline' ) }
						value={ String( titleLevel ) }
						options={ [ 2, 3, 4, 5, 6 ].map( ( l ) => ( { value: String( l ), label: `H${ l }` } ) ) }
						onChange={ ( value ) => setAttributes( { titleLevel: parseInt( value, 10 ) } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Fade in while scrolling', 'esecom-timeline' ) }
						help={ __( 'Switched off automatically for visitors who prefer reduced motion.', 'esecom-timeline' ) }
						checked={ animate }
						onChange={ ( value ) => setAttributes( { animate: value } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<InspectorControls group="color">
				<PanelColorSettings
					__experimentalIsRenderedInSidebar
					title={ __( 'Timeline', 'esecom-timeline' ) }
					colorSettings={ [
						{
							value: lineColor,
							onChange: ( value ) => setAttributes( { lineColor: value } ),
							label: __( 'Line', 'esecom-timeline' ),
						},
						{
							value: accentColor,
							onChange: ( value ) => setAttributes( { accentColor: value } ),
							label: __( 'Titles and points', 'esecom-timeline' ),
						},
					] }
				/>
			</InspectorControls>
			<div { ...blockProps }>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
