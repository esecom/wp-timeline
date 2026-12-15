import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	InspectorControls,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- so machen es die Kern-Blöcke für eigene Farben im Bereich „Farbe“.
	__experimentalColorGradientSettingsDropdown as ColorGradientSettingsDropdown,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis
	__experimentalUseMultipleOriginColorsAndGradients as useMultipleOriginColorsAndGradients,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';

const ALLOWED = [
	'esecom-timeline/station',
	'core/heading',
	'core/paragraph',
	'core/buttons',
];

const TEMPLATE = [
	[ 'esecom-timeline/station', { year: '2019' } ],
	[ 'esecom-timeline/station', { year: '2022' } ],
	[ 'esecom-timeline/station', { year: '2026' } ],
];

export default function Edit( { attributes, setAttributes, clientId } ) {
	const { layout, animate, titleLevel, lineColor, accentColor } = attributes;

	const style = {};
	if ( lineColor ) {
		style[ '--esecom-tl-line' ] = lineColor;
	}
	if ( accentColor ) {
		style[ '--esecom-tl-accent' ] = accentColor;
	}

	// Wie bei den Kern-Blöcken: eigene Farben als Einträge im Bereich „Farbe“, nicht als verschachteltes Panel.
	const colorGradientSettings = useMultipleOriginColorsAndGradients();

	const blockProps = useBlockProps( {
		className: `esecom-tl esecom-tl--${ layout }`,
		style,
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'esecom-tl__list' },
		{
			allowedBlocks: ALLOWED,
			template: TEMPLATE,
			templateInsertUpdatesSelection: false,
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'esecom-timeline' ) }>
					<SelectControl
						label={ __( 'Arrangement', 'esecom-timeline' ) }
						value={ layout }
						options={ [
							{
								value: 'alternate',
								label: __(
									'Alternating left and right',
									'esecom-timeline'
								),
							},
							{
								value: 'left',
								label: __(
									'Line on the left',
									'esecom-timeline'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
						help={ __(
							'On small screens the line is always on the left.',
							'esecom-timeline'
						) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __(
							'Heading level of the titles',
							'esecom-timeline'
						) }
						value={ String( titleLevel ) }
						options={ [ 2, 3, 4, 5, 6 ].map( ( l ) => ( {
							value: String( l ),
							label: `H${ l }`,
						} ) ) }
						onChange={ ( value ) =>
							setAttributes( {
								titleLevel: parseInt( value, 10 ),
							} )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __(
							'Fade in while scrolling',
							'esecom-timeline'
						) }
						help={ __(
							'Switched off automatically for visitors who prefer reduced motion.',
							'esecom-timeline'
						) }
						checked={ animate }
						onChange={ ( value ) =>
							setAttributes( { animate: value } )
						}
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<InspectorControls group="color">
				<ColorGradientSettingsDropdown
					__experimentalIsRenderedInSidebar
					panelId={ clientId }
					settings={ [
						{
							colorValue: lineColor,
							onColorChange: ( value ) =>
								setAttributes( { lineColor: value } ),
							label: __( 'Line', 'esecom-timeline' ),
							isShownByDefault: true,
							resetAllFilter: () => ( { lineColor: undefined } ),
							clearable: true,
						},
						{
							colorValue: accentColor,
							onColorChange: ( value ) =>
								setAttributes( { accentColor: value } ),
							label: __( 'Titles and points', 'esecom-timeline' ),
							isShownByDefault: true,
							resetAllFilter: () => ( {
								accentColor: undefined,
							} ),
							clearable: true,
						},
					] }
					{ ...colorGradientSettings }
				/>
			</InspectorControls>
			<div { ...blockProps }>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
