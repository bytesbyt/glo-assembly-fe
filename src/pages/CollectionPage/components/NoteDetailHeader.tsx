/**
 * Note Detail Header Component
 * Header section of note detail view with edit controls
 */

import React, { useCallback, useMemo, type ChangeEvent, type FormEvent } from 'react';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  useTheme,
  type Theme,
  type SxProps,
  type SelectChangeEvent,
} from '@mui/material';
import { ArrowLeft, Edit2, Save, X, Calendar, Trash, Clock, AlertCircle } from 'lucide-react';

import { CATEGORIES } from '@/constants/note.constants';
import type { Note, NoteCategory, CategoryInfo } from '@/models/note.model';
import { formatDate, formatTime, formatDateForInput } from '@/utils/dateUtils';

/**
 * Draft note state for editing
 */
interface NoteDraft {
  title: string;
  content: string;
  categoryName: string;
  dueDate: Date | null;
  isCompleted: boolean;
  images: string[];
}

/**
 * Props for NoteDetailHeader component
 */
interface NoteDetailHeaderProps {
  /**
   * The note being displayed
   */
  note: Note;

  /**
   * Whether the note is being edited
   */
  isEditing: boolean;

  /**
   * Draft state for editing
   */
  draft: NoteDraft | null;

  /**
   * Function to update draft state
   */
  setDraft: React.Dispatch<React.SetStateAction<NoteDraft | null>>;

  /**
   * Whether on mobile view
   */
  isMobile: boolean;

  /**
   * Callback for back navigation
   */
  onBack?: () => void;

  /**
   * Callback to start editing
   */
  onEdit: () => void;

  /**
   * Callback to save changes
   */
  onSave?: (e: FormEvent) => void;

  /**
   * Callback to cancel editing
   */
  onCancel: () => void;

  /**
   * Callback to delete the note
   */
  onDelete?: (noteId: string) => void;

  /**
   * Callback to toggle completion status
   */
  onToggleDone?: (noteId: string, isCompleted: boolean) => void;

  /**
   * Whether the note category requires completion tracking
   */
  requiresCompletion: boolean;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    padding: 3,
    borderBottom: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
  } as SxProps<Theme>,

  headerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  } as SxProps<Theme>,

  titleSection: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  } as SxProps<Theme>,

  titleInput: {
    '& .MuiInputBase-input': {
      fontSize: '1.5rem',
      fontWeight: 500,
      color: theme.palette.text.primary,
    },
  } as SxProps<Theme>,

  titleText: {
    color: theme.palette.text.primary,
  } as SxProps<Theme>,

  actionButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  } as SxProps<Theme>,

  metadataRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    flexWrap: 'wrap',
    overflow: 'auto',
  } as SxProps<Theme>,

  categorySelect: {
    fontSize: '0.75rem',
    minWidth: '120px',
  } as SxProps<Theme>,

  categoryMenuItem: {
    fontSize: '0.75rem',
  } as SxProps<Theme>,

  categoryDot: (color: string) =>
    ({
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: color,
    }) as SxProps<Theme>,

  categoryChip: (color: string) =>
    ({
      backgroundColor: color,
      color: theme.palette.common.white,
      fontSize: '0.75rem',
      height: '24px',
    }) as SxProps<Theme>,

  metadataItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
  } as SxProps<Theme>,

  dueDateInput: {
    '& .MuiInputBase-input': {
      fontSize: '0.75rem',
    },
  } as SxProps<Theme>,

  checkboxLabel: {
    fontSize: '0.75rem',
  } as SxProps<Theme>,
});

/**
 * Note Detail Header Component
 *
 * Displays and manages the header section of the note detail view with:
 * - Title (editable in edit mode)
 * - Category selector
 * - Creation date and time
 * - Due date (for completable categories)
 * - Completion checkbox (for completable categories)
 * - Edit/Save/Cancel/Delete actions
 *
 * @param props - Component props
 * @returns Rendered header component
 *
 * @example
 * ```tsx
 * <NoteDetailHeader
 *   note={currentNote}
 *   isEditing={isEditing}
 *   draft={draft}
 *   setDraft={setDraft}
 *   isMobile={false}
 *   onEdit={handleEdit}
 *   onSave={handleSave}
 *   onCancel={handleCancel}
 *   onDelete={handleDelete}
 *   onToggleDone={handleToggleDone}
 *   requiresCompletion={true}
 * />
 * ```
 */
export const NoteDetailHeader: React.FC<NoteDetailHeaderProps> = ({
  note,
  isEditing,
  draft,
  setDraft,
  isMobile,
  onBack,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onToggleDone,
  requiresCompletion,
}) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Get category info
  const category: CategoryInfo | null = note?.category || null;

  /**
   * Handle title change
   */
  const handleTitleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setDraft((prev) => (prev ? { ...prev, title: e.target.value } : null));
    },
    [setDraft],
  );

  /**
   * Handle category change
   */
  const handleCategoryChange = useCallback(
    (e: SelectChangeEvent<string>) => {
      setDraft((prev) => (prev ? { ...prev, categoryName: e.target.value } : null));
    },
    [setDraft],
  );

  /**
   * Handle due date change
   */
  const handleDueDateChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setDraft((prev) =>
        prev
          ? {
              ...prev,
              dueDate: e.target.value ? new Date(`${e.target.value}T00:00:00`) : null,
            }
          : null,
      );
    },
    [setDraft],
  );

  /**
   * Handle completion status change
   */
  const handleIsCompletedChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (isEditing) {
        setDraft((prev) => (prev ? { ...prev, isCompleted: e.target.checked } : null));
      } else if (onToggleDone) {
        onToggleDone(note._id, e.target.checked);
      }
    },
    [isEditing, setDraft, onToggleDone, note._id],
  );

  /**
   * Handle delete click
   */
  const handleDeleteClick = useCallback(() => {
    if (onDelete) {
      onDelete(note._id);
    }
  }, [onDelete, note._id]);

  return (
    <Box sx={styles.container}>
      {/* Header Row */}
      <Box sx={styles.headerRow}>
        <Box sx={styles.titleSection}>
          {isMobile && onBack && (
            <IconButton onClick={onBack} size="small">
              <ArrowLeft size={20} />
            </IconButton>
          )}
          <Box sx={styles.titleSection}>
            {isEditing ? (
              <TextField
                value={draft?.title || ''}
                onChange={handleTitleChange}
                variant="standard"
                placeholder="Enter title..."
                sx={styles.titleInput}
                autoFocus
              />
            ) : (
              <Typography variant="h5" sx={styles.titleText}>
                {note.title || 'Untitled Note'}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Action Buttons */}
        <Box sx={styles.actionButtons}>
          {!isEditing ? (
            <>
              {onDelete && (
                <IconButton
                  onClick={handleDeleteClick}
                  size="small"
                  color="error"
                  aria-label="Delete note"
                >
                  <Trash size={18} />
                </IconButton>
              )}
              <IconButton onClick={onEdit} size="small" aria-label="Edit note">
                <Edit2 size={18} />
              </IconButton>
            </>
          ) : (
            <>
              {onSave && (
                <IconButton type="submit" size="small" color="primary" aria-label="Save changes">
                  <Save size={18} />
                </IconButton>
              )}
              <IconButton onClick={onCancel} size="small" aria-label="Cancel editing">
                <X size={18} />
              </IconButton>
            </>
          )}
        </Box>
      </Box>

      {/* Metadata Row */}
      <Box sx={styles.metadataRow}>
        {/* Category */}
        {isEditing ? (
          <Select
            value={draft?.categoryName || ''}
            onChange={handleCategoryChange}
            size="small"
            sx={styles.categorySelect}
          >
            {Object.values(CATEGORIES).map((cat) => (
              <MenuItem key={cat.name} value={cat.name} sx={styles.categoryMenuItem}>
                <Box sx={styles.titleSection}>
                  <Box sx={styles.categoryDot(cat.color)} />
                  {cat.name}
                </Box>
              </MenuItem>
            ))}
          </Select>
        ) : (
          <Chip
            label={category?.name || 'Unknown'}
            size="small"
            sx={styles.categoryChip(category?.color || theme.palette.text.secondary)}
          />
        )}

        {/* Creation Date */}
        <Box sx={styles.metadataItem}>
          <Calendar size={14} color={theme.palette.text.secondary} />
          <Typography variant="caption">{formatDate(note.createdAt)}</Typography>
        </Box>

        {/* Creation Time */}
        <Box sx={styles.metadataItem}>
          <Clock size={14} color={theme.palette.text.secondary} />
          <Typography variant="caption">{formatTime(note.createdAt)}</Typography>
        </Box>

        {/* Due Date (for completable categories) */}
        {requiresCompletion && (
          <Box sx={styles.metadataItem}>
            <AlertCircle size={14} color={theme.palette.text.secondary} />
            {isEditing ? (
              <TextField
                type="date"
                value={draft?.dueDate ? formatDateForInput(draft.dueDate) : ''}
                onChange={handleDueDateChange}
                required={requiresCompletion}
                size="small"
                sx={styles.dueDateInput}
              />
            ) : (
              <Typography variant="caption">
                {note.completion ? formatDate(note.completion.dueDate) : 'No due date'}
              </Typography>
            )}
          </Box>
        )}

        {/* Completion Checkbox (for completable categories) */}
        {requiresCompletion && (
          <FormControlLabel
            control={
              <Checkbox
                checked={
                  isEditing ? Boolean(draft?.isCompleted) : note.completion?.isCompleted || false
                }
                onChange={handleIsCompletedChange}
                size="small"
              />
            }
            label={
              <Typography variant="body2" sx={styles.checkboxLabel}>
                Done
              </Typography>
            }
          />
        )}
      </Box>
    </Box>
  );
};

// Default export for backward compatibility
export default NoteDetailHeader;
