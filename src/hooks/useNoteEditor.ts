/**
 * Note Editor Hook
 * Custom hook for managing note editing state and operations
 */

import { useState, useEffect, useCallback, useMemo, type FormEvent } from 'react';
import { useDispatch } from 'react-redux';

import { CATEGORIES, getCategoryColor, isCompletableCategory } from '@/constants/note.constants';
import { updateNote } from '@/features/notes/noteSlice';
import type { UpdateNoteRequest } from '@/features/notes/types';
import type { AppDispatch } from '@/features/store';
import type { Note, NoteCategory } from '@/models/note.model';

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
 * Hook return type
 */
interface UseNoteEditorReturn {
  isEditing: boolean;
  draft: NoteDraft | null;
  setDraft: React.Dispatch<React.SetStateAction<NoteDraft | null>>;
  requiresCompletion: boolean;
  handleEdit: () => void;
  handleSave: (e: FormEvent) => void;
  handleCancel: () => void;
  handleDeleteImage: (imageIndex: number) => void;
  handleAddImage: (imageUrl: string) => void;
  updateDraftField: <K extends keyof NoteDraft>(field: K, value: NoteDraft[K]) => void;
  canSave: boolean;
  hasChanges: boolean;
}

/**
 * Custom hook for managing note editing
 *
 * @param note - The note to edit
 * @returns Note editor state and handlers
 *
 * @example
 * ```tsx
 * const {
 *   isEditing,
 *   draft,
 *   handleEdit,
 *   handleSave,
 *   handleCancel
 * } = useNoteEditor(note);
 * ```
 */
export const useNoteEditor = (note: Note | null | undefined): UseNoteEditorReturn => {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [draft, setDraft] = useState<NoteDraft | null>(null);

  /**
   * Reset editing state when note changes
   */
  useEffect(() => {
    setIsEditing(false);
    setDraft(null);
  }, [note?._id]);

  /**
   * Check if the note requires completion tracking
   */
  const requiresCompletion = useMemo(() => {
    const categoryName = isEditing ? draft?.categoryName : note?.category?.name;
    return categoryName ? isCompletableCategory(categoryName.toUpperCase()) : false;
  }, [isEditing, draft?.categoryName, note?.category?.name]);

  /**
   * Check if the draft can be saved
   */
  const canSave = useMemo(() => {
    if (!draft || !note) return false;

    // Must have either title or content
    const hasContent = draft.title.trim() || draft.content.trim();

    // Must have a valid category
    const hasValidCategory = draft.categoryName && draft.categoryName in CATEGORIES;

    return hasContent && hasValidCategory;
  }, [draft, note]);

  /**
   * Check if there are unsaved changes
   */
  const hasChanges = useMemo(() => {
    if (!draft || !note) return false;

    return (
      draft.title !== (note.title || '') ||
      draft.content !== (note.content || '') ||
      draft.categoryName !== (note.category?.name || '') ||
      draft.dueDate?.getTime() !==
        (note.completion?.dueDate ? new Date(note.completion.dueDate).getTime() : null) ||
      draft.isCompleted !== (note.completion?.isCompleted || false) ||
      JSON.stringify(draft.images) !== JSON.stringify(note.images || [])
    );
  }, [draft, note]);

  /**
   * Start editing the note
   */
  const handleEdit = useCallback(() => {
    if (!note) return;

    setIsEditing(true);
    setDraft({
      title: note.title || '',
      content: note.content || '',
      categoryName: note.category?.name || 'OTHER',
      dueDate: note.completion?.dueDate ? new Date(note.completion.dueDate) : null,
      isCompleted: note.completion?.isCompleted || false,
      images: [...(note.images || [])],
    });
  }, [note]);

  /**
   * Save the edited note
   */
  const handleSave = useCallback(
    (e: FormEvent) => {
      e.preventDefault();

      if (!note || !draft || !canSave) return;

      const categoryName = draft.categoryName.toUpperCase() as keyof typeof CATEGORIES;
      const categoryColor = getCategoryColor(categoryName);

      const noteData: UpdateNoteRequest['noteData'] = {
        title: draft.title.trim(),
        content: draft.content.trim(),
        images: draft.images,
        category: {
          name: draft.categoryName,
          color: categoryColor,
        } as NoteCategory,
      };

      // Add completion data if required
      if (requiresCompletion) {
        noteData.completion = {
          dueDate: draft.dueDate,
          isCompleted: draft.isCompleted,
        };
      } else {
        noteData.completion = null;
      }

      dispatch(
        updateNote({
          noteId: note._id,
          noteData,
        }),
      );

      setIsEditing(false);
      setDraft(null);
    },
    [note, draft, canSave, requiresCompletion, dispatch],
  );

  /**
   * Cancel editing
   */
  const handleCancel = useCallback(() => {
    setIsEditing(false);
    setDraft(null);
  }, []);

  /**
   * Delete an image from the draft
   */
  const handleDeleteImage = useCallback(
    (imageIndex: number) => {
      if (!isEditing || !draft) return;

      setDraft((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          images: prev.images.filter((_, index) => index !== imageIndex),
        };
      });
    },
    [isEditing, draft],
  );

  /**
   * Add an image to the draft
   */
  const handleAddImage = useCallback(
    (imageUrl: string) => {
      if (!isEditing) return;

      setDraft((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          images: [...prev.images, imageUrl],
        };
      });
    },
    [isEditing],
  );

  /**
   * Update a specific field in the draft
   */
  const updateDraftField = useCallback(
    <K extends keyof NoteDraft>(field: K, value: NoteDraft[K]) => {
      if (!isEditing) return;

      setDraft((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          [field]: value,
        };
      });
    },
    [isEditing],
  );

  return {
    isEditing,
    draft,
    setDraft,
    requiresCompletion,
    handleEdit,
    handleSave,
    handleCancel,
    handleDeleteImage,
    handleAddImage,
    updateDraftField,
    canSave,
    hasChanges,
  };
};

// Default export for backward compatibility
export default useNoteEditor;
