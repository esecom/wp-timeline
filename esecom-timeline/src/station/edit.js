import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	useInnerBlocksProps,
	RichText,
	MediaUpload,
	MediaUploadCheck,
	BlockControls,
	InspectorControls,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	TextareaControl,
	ToolbarButton,
} from '@wordpress/components';

const TEMPLATE = [
	[
		'core/paragraph',
		{
			placeholder: __(
				'What happened? A few sentences are enough.',
				'esecom-timeline'
			),
		},
	],
];
const ALLOWED = [ 'core/paragraph', 'core/list', 'core/buttons', 'core/quote' ];

export default function Edit( { attributes, setAttributes, context } ) {
	const { year, title, imageId, imageUrl, imageAlt } = attributes;
	const level = context[ 'esecom-timeline/titleLevel' ] || 3;

	const blockProps = useBlockProps( {
		className: 'esecom-tl-station' + ( imageUrl ? ' has-image' : '' ),
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{},
		{ template: TEMPLATE, allowedBlocks: ALLOWED, templateLock: false }
	);

	const onSelect = ( media ) =>
		setAttributes( {
			imageId: media.id,
			imageUrl: media.sizes?.large?.url || media.url,
			imageAlt: media.alt || '',
		} );
	const removeImage = () =>
		setAttributes( { imageId: 0, imageUrl: '', imageAlt: '' } );

	return (
		<>
			<BlockControls group="other">
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ onSelect }
						allowedTypes={ [ 'image' ] }
						value={ imageId }
						render={ ( { open } ) => (
							<ToolbarButton onClick={ open }>
								{ imageUrl
									? __( 'Replace image', 'esecom-timeline' )
									: __( 'Add image', 'esecom-timeline' ) }
							</ToolbarButton>
						) }
					/>
				</MediaUploadCheck>
			</BlockControls>
			{ imageUrl && (
				<InspectorControls>
					<PanelBody title={ __( 'Image', 'esecom-timeline' ) }>
						<TextareaControl
							label={ __(
								'Alternative text',
								'esecom-timeline'
							) }
							value={ imageAlt }
							onChange={ ( value ) =>
								setAttributes( { imageAlt: value } )
							}
							__nextHasNoMarginBottom
						/>
						<Button
							variant="secondary"
							isDestructive
							onClick={ removeImage }
						>
							{ __( 'Remove image', 'esecom-timeline' ) }
						</Button>
					</PanelBody>
				</InspectorControls>
			) }
			<div { ...blockProps }>
				<div className="esecom-tl-station__meta">
					<RichText
						tagName="p"
						className="esecom-tl-station__year"
						value={ year }
						onChange={ ( value ) =>
							setAttributes( { year: value } )
						}
						placeholder={ __( 'Year', 'esecom-timeline' ) }
						allowedFormats={ [] }
						disableLineBreaks
					/>
					{ imageUrl && (
						<figure className="esecom-tl-station__figure">
							<img
								className="esecom-tl-station__img"
								src={ imageUrl }
								alt={ imageAlt }
							/>
						</figure>
					) }
				</div>
				<div className="esecom-tl-station__body">
					<RichText
						tagName={ `h${ level }` }
						className="esecom-tl-station__title"
						value={ title }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
						placeholder={ __( 'Title', 'esecom-timeline' ) }
						allowedFormats={ [
							'core/bold',
							'core/italic',
							'core/link',
						] }
						disableLineBreaks
					/>
					<div { ...innerBlocksProps } />
				</div>
			</div>
		</>
	);
}
