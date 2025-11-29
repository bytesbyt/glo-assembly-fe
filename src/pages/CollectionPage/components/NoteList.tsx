/**
 * NoteList Component
 * Displays a categorized list of notes with filtering and grouping
 */

import React, { useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  Stack,
  Button,
  CircularProgress,
  type SxProps,
  type Theme,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import { CATEGORIES } from '@/constants/note.constants';
import type { Note } from '@/models/note.model';
import { groupNotesByDate } from '@/utils/dateUtils';

import NoteCard from './NoteCard';

/**
 * Props for the NoteList component
 */
interface NoteListProps {
  notes: Note[];
  selectedNote: Note | null | undefined;
  isLoading?: boolean;
  onNoteSelect: (note: Note) => void;
  onCategoryFilter: (category: string) => void;
  onToggleDone: (noteId: string, isCompleted: boolean) => void;
  onDeleteNote: (noteId: string) => void;
  currentCategory?: string;
}

/**
 * Category filter button props
 */
interface CategoryButtonProps {
  category: string;
  color?: string;
  isSelected: boolean;
  onClick: () => void;
}

/**
 * Note group section props
 */
interface NoteGroupProps {
  groupName: string;
  notes: Note[];
  selectedNoteId?: string;
  onNoteSelect: (note: Note) => void;
  onToggleDone: (noteId: string, isCompleted: boolean) => void;
  onDeleteNote: (noteId: string) => void;
}

/**
 * Category filter button component
 */
const CategoryButton: React.FC<CategoryButtonProps> = React.memo(
  ({ category, color, isSelected, onClick }) => {
    const theme = useTheme();

    const buttonSx: SxProps<Theme> = useMemo(
      () => ({
        fontSize: '0.75rem',
        backgroundColor: isSelected ? (color ?? theme.palette.text.secondary) : 'transparent',
        color: isSelected ? 'white' : (color ?? theme.palette.text.secondary),
        borderColor: color,
        fontWeight: isSelected ? 600 : 400,
        borderRadius: '14px',
        '&:hover': {
          backgroundColor: isSelected
            ? (color ?? theme.palette.text.secondary)
            : theme.palette.action.hover,
        },
      }),
      [isSelected, color, theme],
    );

    return (
      <Button
        variant={isSelected ? 'contained' : 'outlined'}
        onClick={onClick}
        color="inherit"
        size="small"
        sx={buttonSx}
      >
        {category}
      </Button>
    );
  },
);

CategoryButton.displayName = 'CategoryButton';

/**
 * Note group section component
 */
const NoteGroup: React.FC<NoteGroupProps> = React.memo(
  ({ groupName, notes, selectedNoteId, onNoteSelect, onToggleDone, onDeleteNote }) => {
    const theme = useTheme();

    if (notes.length === 0) return null;

    return (
      <Box>
        <Box
          sx={{
            padding: '12px 24px 8px 24px',
            borderBottom: `1px solid ${theme.palette.border.default}`,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 600,
              fontSize: '0.875rem',
            }}
          >
            {groupName}
          </Typography>
        </Box>

        {notes.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            isSelected={selectedNoteId === note._id}
            onSelect={onNoteSelect}
            onToggleDone={onToggleDone}
            onDeleteNote={onDeleteNote}
          />
        ))}
      </Box>
    );
  },
);

NoteGroup.displayName = 'NoteGroup';

/**
 * NoteList component for displaying and filtering notes
 *
 * @param props - Component props
 * @returns Rendered note list with category filters
 *
 * @example
 * ```tsx
 * <NoteList
 *   notes={notes}
 *   selectedNote={selectedNote}
 *   onNoteSelect={handleNoteSelect}
 *   onCategoryFilter={handleCategoryFilter}
 *   onToggleDone={handleToggleDone}
 *   onDeleteNote={handleDeleteNote}
 *   currentCategory="all"
 * />
 * ```
 */
export const NoteList: React.FC<NoteListProps> = ({
  notes,
  selectedNote,
  isLoading = false,
  onNoteSelect,
  onCategoryFilter,
  onToggleDone,
  onDeleteNote,
  currentCategory = 'all',
}) => {
  const theme = useTheme();

  // Group notes by date
  const groupedNotes = useMemo(() => groupNotesByDate(notes), [notes]);

  // Handle category filter click
  const handleCategoryClick = useCallback(
    (categoryName: string) => {
      onCategoryFilter(categoryName);
    },
    [onCategoryFilter],
  );

  // Container styles
  const containerSx: SxProps<Theme> = useMemo(
    () => ({
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }),
    [],
  );

  // Header styles
  const headerSx: SxProps<Theme> = useMemo(
    () => ({
      padding: 3,
      borderBottom: `1px solid ${theme.palette.border.default}`,
      backgroundColor: theme.palette.background.paper,
    }),
    [theme],
  );

  // Content area styles
  const contentSx: SxProps<Theme> = useMemo(
    () => ({
      flex: 1,
      overflow: 'auto',
    }),
    [],
  );

  // Loading state styles
  const loadingSx: SxProps<Theme> = useMemo(
    () => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    }),
    [],
  );

  // Empty state styles
  const emptyStateSx: SxProps<Theme> = useMemo(
    () => ({
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      color: theme.palette.text.secondary,
    }),
    [theme],
  );

  // Render loading state
  const renderLoadingState = () => (
    <Box sx={loadingSx}>
      <CircularProgress size={24} />
    </Box>
  );

  // Render empty state
  const renderEmptyState = () => (
    <Box sx={emptyStateSx}>
      <Typography variant="body2">No notes found</Typography>
    </Box>
  );

  // Render note groups
  const renderNoteGroups = () => (
    <>
      {Object.entries(groupedNotes).map(([groupName, groupNotes]) => (
        <NoteGroup
          key={groupName}
          groupName={groupName}
          notes={groupNotes}
          selectedNoteId={selectedNote?._id}
          onNoteSelect={onNoteSelect}
          onToggleDone={onToggleDone}
          onDeleteNote={onDeleteNote}
        />
      ))}
      {notes.length === 0 && renderEmptyState()}
    </>
  );

  return (
    <Box sx={containerSx}>
      {/* Header with category filters */}
      <Box sx={headerSx}>
        <Typography
          variant="h5"
          sx={{
            color: theme.palette.text.primary,
            marginBottom: 2,
          }}
        >
          Collections
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          sx={{
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          {/* All filter button */}
          <CategoryButton
            category="All"
            isSelected={currentCategory === 'all'}
            onClick={() => handleCategoryClick('all')}
          />

          {/* Category filter buttons */}
          {Object.values(CATEGORIES).map((category) => (
            <CategoryButton
              key={category.name}
              category={category.name}
              color={category.color}
              isSelected={currentCategory === category.name}
              onClick={() => handleCategoryClick(category.name)}
            />
          ))}
        </Stack>
      </Box>

      {/* Content area */}
      <Box sx={contentSx}>{isLoading ? renderLoadingState() : renderNoteGroups()}</Box>
    </Box>
  );
};

// Default export for backward compatibility
export default NoteList;
