/**
 * Collection Page Component
 * Main page for viewing and managing notes collection
 */

import { useEffect, useState } from 'react';
import { Container, Grid, Paper, useTheme, useMediaQuery, type Theme } from '@mui/material';
import { useNavigate } from 'react-router-dom';

// Redux
import {
  getNotes,
  clearSelectedNote,
  updateNote,
  deleteNote,
  getNote,
} from '@/features/notes/noteSlice';
import type { GetNotesParams, UpdateNoteRequest } from '@/features/notes/types';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import type { Note, NoteCategory } from '@/models/note.model';

// Components
import NoteDetail from './components/NoteDetail';
import NoteList from './components/NoteList';

// ============================================
// Types
// ============================================

/**
 * Redux state shape for notes
 */
interface NotesReduxState {
  notes: {
    notes: Note[];
    selectedNote: Note | null;
    notesLoading: boolean;
    noteLoading: boolean;
    loading: boolean;
    error: string | null;
  };
}

/**
 * Category filter type
 */
type CategoryFilter = NoteCategory | 'all';

// ============================================
// Constants
// ============================================

const GRID_SPACING = 3;
const CONTAINER_MARGIN_Y = 10;
const CONTAINER_HEIGHT_OFFSET = 100;

// ============================================
// Helper Functions
// ============================================

/**
 * Build API params based on category filter
 */
const buildNotesParams = (category: CategoryFilter): GetNotesParams => {
  if (category === 'all') {
    return {};
  }
  return { category };
};

// ============================================
// Sub-components
// ============================================

/**
 * Paper container component for consistent styling
 */
interface StyledPaperProps {
  theme: Theme;
  children: React.ReactNode;
}

const StyledPaper = ({ theme, children }: StyledPaperProps) => (
  <Paper
    sx={{
      height: '100%',
      backgroundColor: theme.palette.background.paper,
      borderRadius: 2,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      overflow: 'auto',
      display: 'flex',
      flexDirection: 'column',
    }}
  >
    {children}
  </Paper>
);

// ============================================
// Component
// ============================================

/**
 * CollectionPage Component
 *
 * Main page for managing user's notes collection.
 * Features:
 * - Split view with notes list and detail panel
 * - Category filtering
 * - Note completion toggling
 * - Note deletion
 * - Responsive design (mobile shows single panel)
 *
 * @example
 * ```tsx
 * <Route path="/collections" element={<CollectionPage />} />
 * ```
 */
const CollectionPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Redux state
  const { notes, selectedNote, notesLoading, noteLoading } = useAppSelector(
    (state: NotesReduxState) => state.notes,
  );

  // Local state
  const [currentCategory, setCurrentCategory] = useState<CategoryFilter>('all');

  /**
   * Fetch notes when category changes
   */
  useEffect(() => {
    const params = buildNotesParams(currentCategory);
    dispatch(getNotes(params) as any);
  }, [dispatch, currentCategory]);

  /**
   * Auto-select first note on desktop if none selected
   */
  useEffect(() => {
    const shouldAutoSelect = !isMobile && !selectedNote && notes.length > 0;

    if (shouldAutoSelect) {
      const firstNoteId = notes[0]._id;
      dispatch(getNote(firstNoteId) as any);
    }
  }, [isMobile, selectedNote, notes, dispatch]);

  /**
   * Handle note selection
   */
  const handleNoteSelect = (note: Note): void => {
    dispatch(getNote(note._id) as any);
  };

  /**
   * Handle category filter change
   */
  const handleCategoryFilter = (categoryName: CategoryFilter): void => {
    setCurrentCategory(categoryName);
  };

  /**
   * Toggle note completion status
   */
  const handleToggleDone = (noteId: string, isCompleted: boolean): void => {
    const updatePayload: UpdateNoteRequest = {
      noteId,
      noteData: {
        completion: {
          isCompleted,
          dueDate: selectedNote?.completion?.dueDate || new Date(),
        },
      },
    };

    dispatch(updateNote(updatePayload) as any);
  };

  /**
   * Delete a note
   */
  const handleDeleteNote = async (noteId: string): Promise<void> => {
    try {
      await dispatch(deleteNote(noteId) as any).unwrap();

      // Clear selected note if it was deleted
      if (selectedNote?._id === noteId) {
        dispatch(clearSelectedNote());
      }
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  };

  /**
   * Handle back navigation on mobile
   */
  const handleBack = (): void => {
    dispatch(clearSelectedNote());
  };

  /**
   * Determine grid visibility based on selection and device
   */
  const getDetailPanelVisibility = () => ({
    xs: selectedNote ? 'block' : 'none',
    md: 'block',
  });

  const getListPanelVisibility = () => ({
    xs: selectedNote ? 'none' : 'block',
    md: 'block',
  });

  return (
    <Container
      maxWidth="xl"
      sx={{
        my: CONTAINER_MARGIN_Y,
        height: `calc(100vh - ${CONTAINER_HEIGHT_OFFSET}px)`,
        maxHeight: `calc(100vh - ${CONTAINER_HEIGHT_OFFSET}px)`,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        overflow: 'hidden',
      }}
    >
      <Grid
        container
        spacing={GRID_SPACING}
        sx={{
          height: '100%',
          flex: 1,
          minHeight: 0,
          maxHeight: '100%',
        }}
      >
        {/* Note Detail Panel */}
        <Grid
          size={{ xs: 12, md: 6, lg: 7 }}
          sx={{
            display: getDetailPanelVisibility(),
            height: '100%',
            maxHeight: '100%',
          }}
        >
          <StyledPaper theme={theme}>
            <NoteDetail
              note={selectedNote}
              isLoading={noteLoading}
              onBack={handleBack}
              isMobile={isMobile}
              onToggleDone={handleToggleDone}
              onDeleteNote={handleDeleteNote}
            />
          </StyledPaper>
        </Grid>

        {/* Notes List Panel */}
        <Grid
          size={{ xs: 12, md: 6, lg: 5 }}
          sx={{
            display: getListPanelVisibility(),
            height: '100%',
            maxHeight: '100%',
          }}
        >
          <StyledPaper theme={theme}>
            <NoteList
              notes={notes}
              selectedNote={selectedNote}
              isLoading={notesLoading}
              onNoteSelect={handleNoteSelect}
              onCategoryFilter={handleCategoryFilter}
              onToggleDone={handleToggleDone}
              onDeleteNote={handleDeleteNote}
              currentCategory={currentCategory}
            />
          </StyledPaper>
        </Grid>
      </Grid>
    </Container>
  );
};

// ============================================
// Exports
// ============================================

export default CollectionPage;
