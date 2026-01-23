/**
 * Note Detail Component
 * Main component for displaying and editing note details
 */

import React, { useState, useCallback, useMemo, type ChangeEvent, type FormEvent } from 'react';
import {
  Box,
  Typography,
  TextField,
  Dialog,
  IconButton,
  CircularProgress,
  useTheme,
  type Theme,
  type SxProps,
} from '@mui/material';
import { X } from 'lucide-react';

import { useNoteEditor } from '@/hooks/useNoteEditor';
import type { Note } from '@/models/note.model';

import NoteAttachments from './NoteAttachments';
import NoteDetailHeader from './NoteDetailHeader';

/**
 * Props for NoteDetail component
 */
interface NoteDetailProps {
  /**
   * The note to display
   */
  note: Note | null;

  /**
   * Whether the component is loading
   */
  isLoading?: boolean;

  /**
   * Callback for back navigation
   */
  onBack?: () => void;

  /**
   * Whether on mobile view
   */
  isMobile?: boolean;

  /**
   * Callback to delete the note
   */
  onDeleteNote?: (noteId: string) => void;

  /**
   * Callback to toggle completion status
   */
  onToggleDone?: (noteId: string, isCompleted: boolean) => void;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme, isEditing: boolean) => ({
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,

  loadingContainer: {
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  } as SxProps<Theme>,

  emptyStateContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.text.secondary,
    padding: 3,
  } as SxProps<Theme>,

  emptyStateTitle: {
    marginBottom: 1,
  } as SxProps<Theme>,

  emptyStateDescription: {
    textAlign: 'center',
  } as SxProps<Theme>,

  form: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,

  contentContainer: {
    flex: 1,
    padding: 3,
    overflow: 'auto',
    minHeight: 0,
  } as SxProps<Theme>,

  contentTextField: {
    height: '100%',
    '& .MuiOutlinedInput-root': {
      height: '100%',
      alignItems: 'flex-start',
      backgroundColor: isEditing ? undefined : 'transparent',
    },
    '& .MuiInputBase-input': {
      fontSize: '0.875rem',
      lineHeight: isEditing ? undefined : 1.6,
      color: isEditing ? undefined : theme.palette.text.primary,
    },
    '& .MuiOutlinedInput-notchedOutline': {
      border: isEditing ? undefined : 'none',
    },
  } as SxProps<Theme>,

  dialogContent: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    p: 2,
  } as SxProps<Theme>,

  dialogCloseButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    color: 'white',
  } as SxProps<Theme>,

  dialogImage: {
    maxWidth: '100%',
    maxHeight: '80vh',
    objectFit: 'contain',
  } as SxProps<Theme>,
});

/**
 * Note Detail Component
 *
 * Displays and manages the full detail view of a note with:
 * - Header with metadata and actions
 * - Content area (editable in edit mode)
 * - Image attachments gallery
 * - Full-screen image preview
 * - Loading and empty states
 *
 * Features:
 * - Edit mode with save/cancel
 * - Rich text content
 * - Image management (add/delete)
 * - Completion tracking
 * - Category management
 * - Responsive design
 *
 * @param props - Component props
 * @returns Rendered note detail component
 *
 * @example
 * ```tsx
 * <NoteDetail
 *   note={selectedNote}
 *   isLoading={false}
 *   isMobile={false}
 *   onBack={handleBack}
 *   onDeleteNote={handleDelete}
 *   onToggleDone={handleToggleDone}
 * />
 * ```
 */
export const NoteDetail: React.FC<NoteDetailProps> = ({
  note,
  isLoading = false,
  onBack,
  isMobile = false,
  onDeleteNote,
  onToggleDone,
}) => {
  const theme = useTheme();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Use note editor hook
  const {
    isEditing,
    draft,
    setDraft,
    requiresCompletion,
    handleEdit,
    handleSave,
    handleCancel,
    handleDeleteImage,
    handleAddImage,
  } = useNoteEditor(note);

  // Memoized styles
  const styles = useMemo(() => createStyles(theme, isEditing), [theme, isEditing]);

  // Content value for display/edit
  const contentValue = useMemo(() => {
    return isEditing ? draft?.content || '' : note?.content || '';
  }, [isEditing, draft?.content, note?.content]);

  // Attachments images
  const attachmentsImages = useMemo(() => {
    return isEditing ? draft?.images || [] : note?.images || [];
  }, [isEditing, draft?.images, note?.images]);

  // Show attachments section
  const showAttachments = useMemo(() => {
    return isEditing || attachmentsImages.length > 0;
  }, [isEditing, attachmentsImages.length]);

  /**
   * Handle content change in edit mode
   */
  const handleContentChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (isEditing) {
        setDraft((prev) => (prev ? { ...prev, content: e.target.value } : null));
      }
    },
    [isEditing, setDraft],
  );

  /**
   * Handle image click for preview
   */
  const handleImageClick = useCallback((img: string) => {
    setSelectedImage(img);
  }, []);

  /**
   * Handle dialog close
   */
  const handleDialogClose = useCallback(() => {
    setSelectedImage(null);
  }, []);

  /**
   * Handle delete note
   */
  const handleDelete = useCallback(
    (noteId: string) => {
      if (onDeleteNote) {
        onDeleteNote(noteId);
      }
    },
    [onDeleteNote],
  );

  /**
   * Handle form submit
   */
  const handleFormSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      handleSave(e);
    },
    [handleSave],
  );

  // Loading state
  if (isLoading) {
    return (
      <Box sx={styles.loadingContainer}>
        <CircularProgress size={24} />
      </Box>
    );
  }

  // Empty state
  if (!note) {
    return (
      <Box sx={styles.emptyStateContainer}>
        <Typography variant="h6" sx={styles.emptyStateTitle}>
          Select a note to view
        </Typography>
        <Typography variant="body2" sx={styles.emptyStateDescription}>
          Choose a note from the list to see its details and edit content
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={styles.container}>
      <form onSubmit={handleFormSubmit} style={styles.form as React.CSSProperties}>
        {/* Header */}
        <NoteDetailHeader
          note={note}
          isEditing={isEditing}
          draft={draft}
          setDraft={setDraft}
          isMobile={isMobile}
          onBack={onBack}
          onEdit={handleEdit}
          onSave={handleSave}
          onCancel={handleCancel}
          onDelete={handleDelete}
          onToggleDone={onToggleDone}
          requiresCompletion={requiresCompletion}
        />

        {/* Content Area */}
        <Box sx={styles.contentContainer}>
          <TextField
            multiline
            fullWidth
            value={contentValue}
            onChange={handleContentChange}
            variant="outlined"
            slotProps={{
              htmlInput: {
                readOnly: !isEditing,
              },
            }}
            placeholder={isEditing ? 'Write your note content...' : undefined}
            sx={styles.contentTextField}
          />
        </Box>
      </form>

      {/* Attachments */}
      {showAttachments && (
        <NoteAttachments
          images={attachmentsImages}
          isEditing={isEditing}
          onDeleteImage={handleDeleteImage}
          onImageClick={handleImageClick}
          onAddImage={handleAddImage}
        />
      )}

      {/* Image Preview Dialog */}
      <Dialog open={Boolean(selectedImage)} onClose={handleDialogClose} maxWidth="lg">
        <Box sx={styles.dialogContent}>
          <Box>
            <IconButton
              onClick={handleDialogClose}
              sx={styles.dialogCloseButton}
              aria-label="Close image preview"
            >
              <X size={20} strokeWidth={3} />
            </IconButton>
          </Box>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Note attachment"
              style={styles.dialogImage as React.CSSProperties}
            />
          )}
        </Box>
      </Dialog>
    </Box>
  );
};

// Default export for backward compatibility
export default NoteDetail;
