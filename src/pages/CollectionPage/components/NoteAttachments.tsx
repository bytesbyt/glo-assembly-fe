/**
 * Note Attachments Component
 * Displays and manages image attachments for notes
 */

import { useState, useCallback, memo } from 'react';
import { Box, Button, Typography, useTheme, Grid, type Theme } from '@mui/material';
import { ZoomIn, X, Plus } from 'lucide-react';

// Components
// @ts-ignore - Will be converted to TypeScript later
import CloudinaryUploadWidget from '@/utils/CloudinaryUploadWidget';

// ============================================
// Types
// ============================================

/**
 * Props for NoteAttachments component
 */
export interface NoteAttachmentsProps {
  /** Array of image URLs */
  images?: string[];
  /** Whether the component is in editing mode */
  isEditing?: boolean;
  /** Callback when an image is deleted */
  onDeleteImage?: (index: number) => void;
  /** Callback when an image is clicked for preview */
  onImageClick?: (imageUrl: string) => void;
  /** Callback when a new image is added */
  onAddImage?: (imageUrl: string) => void;
  /** Maximum number of images allowed */
  maxImages?: number;
}

/**
 * Props for individual image attachment
 */
interface ImageAttachmentProps {
  image: string;
  index: number;
  isEditing: boolean;
  theme: Theme;
  onDelete?: (index: number) => void;
  onClick?: (imageUrl: string) => void;
}

/**
 * Props for Cloudinary upload widget
 */
interface CloudinaryWidgetProps {
  uploadImage?: (url: string) => void;
  children: (openWidget: () => void) => React.ReactNode;
}

// ============================================
// Constants
// ============================================

const DEFAULT_MAX_IMAGES = 5;
const IMAGE_SIZE = 100;
const BORDER_RADIUS = '8px';
const ZOOM_ICON_SIZE = '1.2rem';
const DELETE_BUTTON_SIZE = 20;

// ============================================
// Sub-components
// ============================================

/**
 * Individual image attachment component
 */
const ImageAttachment = memo(
  ({ image, index, isEditing, theme, onDelete, onClick }: ImageAttachmentProps) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleImageClick = useCallback(() => {
      onClick?.(image);
    }, [onClick, image]);

    const handleDeleteClick = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete?.(index);
      },
      [onDelete, index],
    );

    return (
      <Box
        sx={{
          position: 'relative',
          width: `${IMAGE_SIZE}px`,
          height: `${IMAGE_SIZE}px`,
          borderRadius: BORDER_RADIUS,
          overflow: 'visible',
          boxShadow: '1px 1px 3px #00000037',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Box
          onClick={handleImageClick}
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: BORDER_RADIUS,
            overflow: 'hidden',
            cursor: 'pointer',
            '&:hover img': { transform: 'scale(1.05)' },
          }}
        >
          <img
            src={image}
            alt={`Attachment ${index + 1}`}
            style={{
              objectFit: 'cover',
              width: '100%',
              height: '100%',
              transition: 'transform 0.3s ease',
            }}
            loading="lazy"
          />

          {/* Zoom overlay */}
          <Box
            sx={{
              position: 'absolute',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              height: '100%',
              top: 0,
              left: 0,
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease',
              color: '#fff',
              backgroundColor: 'rgba(0,0,0,0.4)',
              pointerEvents: 'none',
            }}
          >
            <ZoomIn size={ZOOM_ICON_SIZE} />
          </Box>
        </Box>

        {/* Delete button */}
        {isEditing && (
          <Button
            color="error"
            size="small"
            variant="contained"
            onClick={handleDeleteClick}
            aria-label={`Delete attachment ${index + 1}`}
            sx={{
              position: 'absolute',
              top: -8,
              right: -8,
              borderRadius: '50%',
              minWidth: 'auto',
              width: `${DELETE_BUTTON_SIZE}px`,
              height: `${DELETE_BUTTON_SIZE}px`,
              padding: 0,
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          >
            <X size={12} />
          </Button>
        )}
      </Box>
    );
  },
);

ImageAttachment.displayName = 'ImageAttachment';

/**
 * Add image button component
 */
const AddImageButton = memo(
  ({ theme, onAddImage }: { theme: Theme; onAddImage?: (url: string) => void }) => (
    <CloudinaryUploadWidget uploadImage={onAddImage}>
      {(openWidget: () => void) => (
        <Box
          onClick={openWidget}
          role="button"
          tabIndex={0}
          aria-label="Add new image"
          sx={{
            width: `${IMAGE_SIZE}px`,
            height: `${IMAGE_SIZE}px`,
            borderRadius: BORDER_RADIUS,
            border: `2px dashed ${theme.palette.divider}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: theme.palette.primary.main,
              backgroundColor: theme.palette.action.hover,
            },
            '&:focus': {
              outline: `2px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openWidget();
            }
          }}
        >
          <Plus size={24} color={theme.palette.text.secondary} />
          <Typography
            variant="caption"
            sx={{
              color: theme.palette.text.secondary,
              fontSize: '0.7rem',
              marginTop: 0.5,
              textAlign: 'center',
            }}
          >
            Add Image
          </Typography>
        </Box>
      )}
    </CloudinaryUploadWidget>
  ),
);

AddImageButton.displayName = 'AddImageButton';

// ============================================
// Component
// ============================================

/**
 * NoteAttachments Component
 *
 * Displays image attachments for a note with optional editing capabilities.
 * Features:
 * - Image grid display
 * - Click to preview images
 * - Delete images in edit mode
 * - Add new images via Cloudinary
 * - Responsive grid layout
 *
 * @example
 * ```tsx
 * <NoteAttachments
 *   images={['url1.jpg', 'url2.jpg']}
 *   isEditing={true}
 *   onImageClick={(url) => openImagePreview(url)}
 *   onDeleteImage={(index) => removeImage(index)}
 *   onAddImage={(url) => addImage(url)}
 * />
 * ```
 */
const NoteAttachments = ({
  images = [],
  isEditing = false,
  onDeleteImage,
  onImageClick,
  onAddImage,
  maxImages = DEFAULT_MAX_IMAGES,
}: NoteAttachmentsProps) => {
  const theme = useTheme();

  /**
   * Check if more images can be added
   */
  const canAddMore = isEditing && images.length < maxImages;

  /**
   * Grid size configuration for responsive layout
   */
  const gridSize = { xs: 4, sm: 2.4, md: 4, lg: 2.4 };

  // Don't render if no images and not editing
  if (!images.length && !isEditing) {
    return null;
  }

  return (
    <>
      {/* Header */}
      <Typography
        sx={{
          borderTop: `1px solid ${theme.palette.divider}`,
          paddingTop: 3,
          paddingInline: 3,
          color: theme.palette.text.secondary,
          fontSize: '0.75rem',
          fontWeight: 600,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        }}
      >
        Attachments ({images.length}/{maxImages})
      </Typography>

      {/* Images Grid */}
      <Grid
        container
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: 2,
        }}
        spacing={2}
      >
        {/* Image attachments */}
        {images.map((image, idx) => (
          <Grid
            key={`attachment-${idx}`}
            size={gridSize}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <ImageAttachment
              image={image}
              index={idx}
              isEditing={isEditing}
              theme={theme}
              onDelete={onDeleteImage}
              onClick={onImageClick}
            />
          </Grid>
        ))}

        {/* Add image button */}
        {canAddMore && (
          <Grid
            size={gridSize}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <AddImageButton theme={theme} onAddImage={onAddImage} />
          </Grid>
        )}
      </Grid>
    </>
  );
};

// ============================================
// Exports
// ============================================

export default memo(NoteAttachments);
