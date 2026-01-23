/**
 * Note Card Component
 * Individual note item display in the notes list
 */

import { memo, useCallback, type MouseEvent, type ChangeEvent } from 'react';
import { Box, Typography, Chip, IconButton, Checkbox, useTheme, type Theme } from '@mui/material';
import { Image, Trash2 } from 'lucide-react';

import { NoteCategory, type Note } from '@/models/note.model';
import { formatRelativeDate } from '@/utils/dateUtils';

// ============================================
// Types
// ============================================

/**
 * Props for NoteCard component
 */
export interface NoteCardProps {
  /** The note to display */
  note: Note;
  /** Whether this note is currently selected */
  isSelected?: boolean;
  /** Callback when the note is clicked/selected */
  onSelect: (note: Note) => void;
  /** Callback to toggle completion status */
  onToggleDone?: (noteId: string, isCompleted: boolean) => void;
  /** Callback to delete the note */
  onDeleteNote?: (noteId: string) => void;
  /** Disable interactive elements */
  disabled?: boolean;
  /** Show compact view */
  compact?: boolean;
}

/**
 * Note metadata display props
 */
interface NoteMetadataProps {
  category: {
    name?: string;
    color?: string;
  };
  createdAt: Date | string;
  theme: Theme;
}

// ============================================
// Constants
// ============================================

const COMPLETABLE_CATEGORIES: NoteCategory[] = [NoteCategory.TASK, NoteCategory.REMINDER];

const TRUNCATE_LINES = 2;
const IMAGE_ICON_SIZE = '1rem';
const DELETE_ICON_SIZE = 14;
const CHECKBOX_SIZE = 'small' as const;

// ============================================
// Helper Functions
// ============================================

/**
 * Check if a note category supports completion
 */
const isCompletableCategory = (categoryName?: string): boolean => {
  return COMPLETABLE_CATEGORIES.some((cat) => cat === categoryName);
};

/**
 * Check if a note has valid completion data
 */
const hasValidCompletion = (note: Note): boolean => {
  return (
    note.completion !== null &&
    note.completion !== undefined &&
    isCompletableCategory(note.category?.name)
  );
};

// ============================================
// Sub-components
// ============================================

/**
 * Note metadata display (category chip and date)
 */
const NoteMetadata = memo(({ category, createdAt, theme }: NoteMetadataProps) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
    <Chip
      label={category?.name || 'Unknown'}
      size="small"
      sx={{
        backgroundColor: category?.color || '#737373',
        color: '#FFFFFF',
        fontSize: '0.625rem',
        height: '20px',
        fontWeight: 500,
      }}
    />
    <Typography
      variant="caption"
      sx={{
        color: theme.palette.text.secondary,
        fontSize: '0.625rem',
      }}
    >
      {formatRelativeDate(createdAt)}
    </Typography>
  </Box>
));

NoteMetadata.displayName = 'NoteMetadata';

// ============================================
// Component
// ============================================

/**
 * NoteCard Component
 *
 * Displays a single note in the notes list with:
 * - Title and content preview
 * - Category chip
 * - Creation date
 * - Completion checkbox (for Task/Reminder)
 * - Delete button
 * - Image indicator
 *
 * @example
 * ```tsx
 * <NoteCard
 *   note={noteData}
 *   isSelected={selectedId === noteData._id}
 *   onSelect={(note) => handleSelect(note)}
 *   onToggleDone={(id, completed) => updateCompletion(id, completed)}
 *   onDeleteNote={(id) => deleteNote(id)}
 * />
 * ```
 */
const NoteCard = ({
  note,
  isSelected = false,
  onSelect,
  onToggleDone,
  onDeleteNote,
  disabled = false,
  compact = false,
}: NoteCardProps) => {
  const theme = useTheme();

  // Computed properties
  const showCheckbox = hasValidCompletion(note);
  const isCompleted = note.completion?.isCompleted || false;
  const hasImages = note.images && note.images.length > 0;

  /**
   * Handle note selection
   */
  const handleClick = useCallback(() => {
    if (!disabled) {
      onSelect(note);
    }
  }, [note, onSelect, disabled]);

  /**
   * Handle note deletion
   */
  const handleDelete = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (onDeleteNote && !disabled) {
        onDeleteNote(note._id);
      }
    },
    [note._id, onDeleteNote, disabled],
  );

  /**
   * Handle completion toggle
   */
  const handleCheckboxChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      e.stopPropagation();
      if (onToggleDone && !disabled) {
        onToggleDone(note._id, !isCompleted);
      }
    },
    [note._id, isCompleted, onToggleDone, disabled],
  );

  /**
   * Prevent checkbox click from bubbling
   */
  const handleCheckboxClick = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  }, []);

  return (
    <Box
      onClick={handleClick}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`Note: ${note.title}`}
      aria-selected={isSelected}
      sx={{
        padding: compact ? 1.5 : 2,
        borderBottom: `1px solid ${theme.palette.divider}`,
        backgroundColor: isSelected ? theme.palette.action.selected : 'transparent',
        cursor: disabled ? 'default' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'background-color 0.2s ease',
        '&:hover': {
          backgroundColor: disabled ? 'transparent' : theme.palette.action.hover,
        },
        '&:focus': {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: -2,
        },
        '&:last-child': {
          borderBottom: 'none',
        },
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        {/* Main content */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {/* Title row */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginBottom: 0.5 }}>
            {showCheckbox && (
              <Checkbox
                checked={isCompleted}
                onChange={handleCheckboxChange}
                onClick={handleCheckboxClick}
                disabled={disabled}
                size={CHECKBOX_SIZE}
                slotProps={{
                  input: {
                    'aria-label': `Mark ${note.title} as ${isCompleted ? 'incomplete' : 'complete'}`,
                  },
                }}
                sx={{
                  padding: 0,
                  marginRight: 0.5,
                  color: theme.palette.text.secondary,
                }}
              />
            )}

            <Typography
              variant="subtitle2"
              component="h3"
              sx={{
                flex: 1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                textDecoration: isCompleted && showCheckbox ? 'line-through' : 'none',
                opacity: isCompleted && showCheckbox ? 0.6 : 1,
                fontWeight: 500,
                color: theme.palette.text.primary,
              }}
            >
              {note.title}
            </Typography>

            {hasImages && (
              <Box
                component="span"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
                aria-label={`${note.images.length} image${note.images.length > 1 ? 's' : ''} attached`}
              >
                <Image
                  size={IMAGE_ICON_SIZE}
                  strokeWidth={1.7}
                  color={theme.palette.text.secondary}
                />
                {note.images.length > 1 && (
                  <Typography
                    variant="caption"
                    sx={{
                      marginLeft: 0.5,
                      color: theme.palette.text.secondary,
                      fontSize: '0.625rem',
                    }}
                  >
                    {note.images.length}
                  </Typography>
                )}
              </Box>
            )}
          </Box>

          {/* Content preview */}
          {!compact && note.content && (
            <Typography
              variant="body2"
              component="p"
              sx={{
                color: theme.palette.text.secondary,
                fontSize: '0.75rem',
                lineHeight: 1.4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: TRUNCATE_LINES,
                WebkitBoxOrient: 'vertical',
                marginBottom: 1,
                opacity: isCompleted && showCheckbox ? 0.6 : 1,
              }}
            >
              {note.content}
            </Typography>
          )}

          {/* Metadata */}
          <NoteMetadata category={note.category} createdAt={note.createdAt} theme={theme} />
        </Box>

        {/* Delete button */}
        {onDeleteNote && (
          <IconButton
            onClick={handleDelete}
            disabled={disabled}
            size="small"
            aria-label={`Delete ${note.title}`}
            sx={{
              color: theme.palette.text.secondary,
              padding: 0.5,
              '&:hover': {
                color: theme.palette.error.main,
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            <Trash2 size={DELETE_ICON_SIZE} />
          </IconButton>
        )}
      </Box>
    </Box>
  );
};

// ============================================
// Exports
// ============================================

export default memo(NoteCard);
