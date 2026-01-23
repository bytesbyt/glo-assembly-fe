/**
 * Notes Slice
 * Redux slice for notes state management
 */

import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

import type {
  NotesState,
  GetNotesParams,
  CreateNoteRequest,
  UpdateNoteRequest,
  StaticsQuery,
  NotesResponse,
  NoteResponse,
  StaticsResponse,
  NoteStatics,
} from '@/features/notes/types';
import { showToast } from '@/features/toast/toastSlice';
import type { Note } from '@/models/note.model';
import { api, extractErrorMessage } from '@/utils/api';

/**
 * API Response types
 */
interface CreateNoteResponse {
  message: string;
  note: Note;
}

interface UpdateNoteResponse {
  message: string;
  note: Note;
}

interface DeleteNoteResponse {
  message: string;
}

/**
 * Initial state for notes slice
 */
const initialState: NotesState = {
  notes: [],
  statics: {
    monthlyNotes: [],
    dailyCounts: [],
    total: 0,
  },
  selectedNote: null,
  loading: false,
  notesLoading: false,
  noteLoading: false,
  error: null,
};

/**
 * Get notes list with optional filters
 */
export const getNotes = createAsyncThunk<
  Note[],
  GetNotesParams | undefined,
  { rejectValue: string }
>('notes/getNotes', async (params = {}, { dispatch, rejectWithValue }) => {
  try {
    const queryParams: Record<string, any> = {};
    if (params.category) queryParams.category = params.category;
    if (params.isCompleted !== undefined) queryParams.isCompleted = params.isCompleted;

    const { data } = await api.get<NotesResponse>('/notes', { params: queryParams });
    return data.notes;
  } catch (error) {
    const errorMessage = extractErrorMessage(error);
    dispatch(showToast({ message: errorMessage, severity: 'error' }));
    return rejectWithValue(errorMessage);
  }
});

/**
 * Get single note by ID
 */
export const getNote = createAsyncThunk<Note, string, { rejectValue: string }>(
  'notes/getNote',
  async (noteId, { dispatch, rejectWithValue }) => {
    try {
      const { data } = await api.get<NoteResponse>(`/notes/${noteId}`);
      return data.note;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      dispatch(showToast({ message: errorMessage, severity: 'error' }));
      return rejectWithValue(errorMessage);
    }
  },
);

/**
 * Create note with AI suggestions
 */
export const createNoteWithSuggestion = createAsyncThunk<
  Note,
  CreateNoteRequest,
  { rejectValue: string }
>('notes/createWithSuggestion', async ({ content, images = [] }, { dispatch, rejectWithValue }) => {
  try {
    const { data } = await api.post<CreateNoteResponse>('/notes/suggest', {
      content,
      images,
    });
    dispatch(showToast({ message: data.message, severity: 'success' }));
    return data.note;
  } catch (error) {
    const errorMessage = extractErrorMessage(error);
    dispatch(showToast({ message: errorMessage, severity: 'error' }));
    return rejectWithValue(errorMessage);
  }
});

/**
 * Update existing note
 */
export const updateNote = createAsyncThunk<Note, UpdateNoteRequest, { rejectValue: string }>(
  'notes/updateNote',
  async ({ noteId, noteData }, { dispatch, rejectWithValue }) => {
    try {
      const { data } = await api.put<UpdateNoteResponse>(`/notes/${noteId}`, noteData);
      dispatch(showToast({ message: data.message, severity: 'success' }));
      return data.note;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      dispatch(showToast({ message: errorMessage, severity: 'error' }));
      return rejectWithValue(errorMessage);
    }
  },
);

/**
 * Delete note by ID
 */
export const deleteNote = createAsyncThunk<string, string, { rejectValue: string }>(
  'notes/deleteNote',
  async (noteId, { dispatch, rejectWithValue }) => {
    try {
      const { data } = await api.delete<DeleteNoteResponse>(`/notes/${noteId}`);
      dispatch(showToast({ message: data.message, severity: 'success' }));
      return noteId;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      dispatch(showToast({ message: errorMessage, severity: 'error' }));
      return rejectWithValue(errorMessage);
    }
  },
);

/**
 * Get calendar statistics
 */
export const getStatics = createAsyncThunk<
  NoteStatics,
  StaticsQuery | undefined,
  { rejectValue: string }
>('notes/getStatics', async (query = {}, { dispatch, rejectWithValue }) => {
  try {
    const { data } = await api.get<StaticsResponse>('/notes/statics', {
      params: query,
    });
    return data.data;
  } catch (error) {
    const errorMessage = extractErrorMessage(error);
    dispatch(showToast({ message: errorMessage, severity: 'error' }));
    return rejectWithValue(errorMessage);
  }
});

/**
 * Notes slice
 */
const noteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    /**
     * Clear selected note
     */
    clearSelectedNote(state) {
      state.selectedNote = null;
    },

    /**
     * Set selected note
     */
    setSelectedNote(state, action: PayloadAction<Note | null>) {
      state.selectedNote = action.payload;
    },

    /**
     * Update note in list
     */
    updateNoteInList(state, action: PayloadAction<Note>) {
      const updatedNote = action.payload;
      const noteIndex = state.notes.findIndex((note) => note._id === updatedNote._id);
      if (noteIndex !== -1) {
        state.notes[noteIndex] = updatedNote;
      }
      if (state.selectedNote?._id === updatedNote._id) {
        state.selectedNote = updatedNote;
      }
    },

    /**
     * Remove note from list
     */
    removeNoteFromList(state, action: PayloadAction<string>) {
      const noteId = action.payload;
      state.notes = state.notes.filter((note) => note._id !== noteId);
      if (state.selectedNote?._id === noteId) {
        state.selectedNote = null;
      }
    },

    /**
     * Clear all notes
     */
    clearNotes(state) {
      state.notes = [];
      state.selectedNote = null;
      state.error = null;
    },

    /**
     * Clear error
     */
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get notes list
      .addCase(getNotes.pending, (state) => {
        state.error = null;
        state.notesLoading = true;
      })
      .addCase(getNotes.fulfilled, (state, action) => {
        state.error = null;
        state.notes = action.payload;
        state.notesLoading = false;
      })
      .addCase(getNotes.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to fetch notes';
        state.notesLoading = false;
      })

      // Get single note
      .addCase(getNote.pending, (state) => {
        state.error = null;
        state.noteLoading = true;
      })
      .addCase(getNote.fulfilled, (state, action) => {
        state.error = null;
        state.selectedNote = action.payload;
        state.noteLoading = false;
      })
      .addCase(getNote.rejected, (state, action) => {
        state.error = action.payload ?? 'Failed to fetch note';
        state.noteLoading = false;
      })

      // Create note with AI suggestions
      .addCase(createNoteWithSuggestion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNoteWithSuggestion.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        if (action.payload) {
          state.notes.unshift(action.payload);
          state.selectedNote = action.payload;
        }
      })
      .addCase(createNoteWithSuggestion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to create note';
      })

      // Update note
      .addCase(updateNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        const updatedNote = action.payload;
        const noteIndex = state.notes.findIndex((note) => note._id === updatedNote._id);
        if (noteIndex !== -1) {
          state.notes[noteIndex] = updatedNote;
        }

        if (state.selectedNote?._id === updatedNote._id) {
          state.selectedNote = updatedNote;
        }
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to update note';
      })

      // Delete note
      .addCase(deleteNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const deletedNoteId = action.payload;

        state.notes = state.notes.filter((note) => note._id !== deletedNoteId);

        if (state.selectedNote?._id === deletedNoteId) {
          state.selectedNote = null;
        }
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to delete note';
      })

      // Get calendar statistics
      .addCase(getStatics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStatics.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.statics = action.payload;
      })
      .addCase(getStatics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch statistics';
      });
  },
});

// Export actions
export const {
  clearSelectedNote,
  setSelectedNote,
  updateNoteInList,
  removeNoteFromList,
  clearNotes,
  clearError,
} = noteSlice.actions;

// Export reducer
export default noteSlice.reducer;

// Selectors
export const selectNotes = (state: { notes: NotesState }) => state.notes.notes;
export const selectSelectedNote = (state: { notes: NotesState }) => state.notes.selectedNote;
export const selectNotesLoading = (state: { notes: NotesState }) => state.notes.notesLoading;
export const selectNoteLoading = (state: { notes: NotesState }) => state.notes.noteLoading;
export const selectNotesError = (state: { notes: NotesState }) => state.notes.error;
export const selectNoteStatics = (state: { notes: NotesState }) => state.notes.statics;
export const selectNotesCount = (state: { notes: NotesState }) => state.notes.notes.length;
