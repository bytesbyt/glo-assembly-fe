/**
 * Task Board Component
 * Displays tasks and reminders grouped by time period
 */

import React, { useMemo, useCallback } from 'react';
import {
  Box,
  Checkbox,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
  useTheme,
  type Theme,
  type SxProps,
  type CheckboxProps,
} from '@mui/material';
import { Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';

import { updateNote, deleteNote, getStatics } from '@/features/notes/noteSlice';
import type { CalendarStatistics } from '@/models/calendar.model';
import type { Note } from '@/models/note.model';
import type { AppDispatch } from '@/store';
import { formatRelativeDate } from '@/utils/dateUtils';

/**
 * Props for TaskBoard component
 */
interface TaskBoardProps {
  /**
   * Calendar statistics data
   */
  statics: CalendarStatistics;

  /**
   * Current date for filtering
   */
  currentDate: Date;
}

/**
 * Task item component props
 */
interface TaskItemProps {
  note: Note;
  onToggleDone: (noteId: string, isCompleted: boolean) => void;
  onDelete: (noteId: string) => void;
  theme: Theme;
}

/**
 * Task section component props
 */
interface TaskSectionProps {
  title: string;
  tasks: Note[];
  color?: string;
  showMarginTop: boolean;
  onToggleDone: (noteId: string, isCompleted: boolean) => void;
  onDelete: (noteId: string) => void;
  theme: Theme;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    padding: '1.5rem 1rem',
    borderRadius: 2,
    width: '100%',
    maxHeight: { xs: '25rem', md: '33.6275rem' },
    height: { xs: 'auto', md: '100%' },
    display: 'flex',
    flexDirection: 'column',
  } as SxProps<Theme>,

  header: {
    display: 'flex',
    flexDirection: 'column',
    position: 'sticky',
    top: 0,
    zIndex: 1,
    pb: 2,
  } as SxProps<Theme>,

  scrollContainer: {
    flex: 1,
    padding: '0 0.25rem',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '0.25rem',
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: '#e8ebf0af',
      borderRadius: '0.1875rem',
      '&:hover': {
        backgroundColor: '#9ca3af',
      },
    },
  } as SxProps<Theme>,

  sectionTitle: (color?: string, hasMarginTop?: boolean) =>
    ({
      fontSize: '0.75rem',
      fontWeight: 600,
      color: color || theme.palette.text.secondary,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      padding: '0.5rem 0 0.25rem 0',
      borderBottom: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
      marginTop: hasMarginTop ? '0.5rem' : 0,
    }) as SxProps<Theme>,

  listItem: (isCompleted: boolean) =>
    ({
      padding: '0.25rem 0',
      borderBottom: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
      opacity: isCompleted ? 0.5 : 1,
      transition: 'opacity 0.3s ease',
    }) as SxProps<Theme>,

  taskTitle: (isCompleted: boolean) =>
    ({
      textDecoration: isCompleted ? 'line-through' : 'none',
      color: isCompleted ? theme.palette.text.secondary : theme.palette.text.primary,
      transition: 'all 0.3s ease',
      fontSize: '0.875rem',
    }) as SxProps<Theme>,

  taskContent: (isCompleted: boolean) =>
    ({
      textDecoration: isCompleted ? 'line-through' : 'none',
      opacity: isCompleted ? 0.7 : 1,
      fontSize: '0.8rem',
    }) as SxProps<Theme>,

  taskDate: (isCompleted: boolean) =>
    ({
      whiteSpace: 'nowrap',
      textDecoration: isCompleted ? 'line-through' : 'none',
      fontSize: '0.7rem',
    }) as SxProps<Theme>,

  actionContainer: {
    display: 'flex',
    alignItems: 'center',
  } as SxProps<Theme>,

  deleteButton: {
    padding: '0.25rem',
    color: theme.palette.text.secondary,
    '&:hover': {
      color: theme.palette.error.main,
      backgroundColor: 'transparent',
    },
  } as SxProps<Theme>,

  checkbox: (color?: string, isCompleted?: boolean) =>
    ({
      color: color || theme.palette.text.secondary,
      opacity: isCompleted ? 0.5 : 0.7,
      '&.Mui-checked': {
        color: color || theme.palette.success?.main || theme.palette.primary.main,
        opacity: 1,
      },
      '&:hover': {
        backgroundColor: 'transparent',
      },
    }) as SxProps<Theme>,

  emptyMessage: {
    color: theme.palette.text.secondary,
  } as SxProps<Theme>,
});

/**
 * Task item component
 */
const TaskItem: React.FC<TaskItemProps> = React.memo(({ note, onToggleDone, onDelete, theme }) => {
  const styles = useMemo(() => createStyles(theme), [theme]);
  const isCompleted = note.completion?.isCompleted || false;

  const handleCheckboxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onToggleDone(note._id, e.target.checked);
    },
    [note._id, onToggleDone],
  );

  const handleDelete = useCallback(() => {
    onDelete(note._id);
  }, [note._id, onDelete]);

  const truncatedContent = useMemo(() => {
    if (!note.content) return null;
    return note.content.length > 30 ? `${note.content.slice(0, 30)}...` : note.content;
  }, [note.content]);

  const formattedDate = useMemo(() => {
    return note.completion?.dueDate ? formatRelativeDate(note.completion.dueDate) : '';
  }, [note.completion?.dueDate]);

  return (
    <ListItem alignItems="flex-start" sx={styles.listItem(isCompleted)}>
      <ListItemText>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography sx={styles.taskTitle(isCompleted)}>{note.title}</Typography>
          <Box sx={styles.actionContainer}>
            <IconButton
              size="small"
              onClick={handleDelete}
              sx={styles.deleteButton}
              aria-label={`Delete ${note.title}`}
            >
              <Trash2 size={14} />
            </IconButton>
            <Checkbox
              checked={isCompleted}
              onChange={handleCheckboxChange}
              size="small"
              sx={styles.checkbox(note.category?.color, isCompleted)}
              inputProps={{
                'aria-label': `Mark ${note.title} as ${isCompleted ? 'incomplete' : 'complete'}`,
              }}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {truncatedContent && (
            <Typography variant="body2" color="text.secondary" sx={styles.taskContent(isCompleted)}>
              {truncatedContent}
            </Typography>
          )}
          <Typography color="text.secondary" sx={styles.taskDate(isCompleted)}>
            {formattedDate}
          </Typography>
        </Box>
      </ListItemText>
    </ListItem>
  );
});

TaskItem.displayName = 'TaskItem';

/**
 * Task section component
 */
const TaskSection: React.FC<TaskSectionProps> = React.memo(
  ({ title, tasks, color, showMarginTop, onToggleDone, onDelete, theme }) => {
    const styles = useMemo(() => createStyles(theme), [theme]);

    if (tasks.length === 0) return null;

    return (
      <>
        <Typography sx={styles.sectionTitle(color, showMarginTop)}>{title}</Typography>
        {tasks.map((note) => (
          <TaskItem
            key={note._id}
            note={note}
            onToggleDone={onToggleDone}
            onDelete={onDelete}
            theme={theme}
          />
        ))}
      </>
    );
  },
);

TaskSection.displayName = 'TaskSection';

/**
 * Task Board Component
 *
 * Displays tasks and reminders organized by time periods:
 * - Today: Tasks due today
 * - Tomorrow: Tasks due tomorrow
 * - Upcoming: Future tasks
 * - Past: Overdue tasks
 *
 * Features:
 * - Mark tasks as complete/incomplete
 * - Delete tasks
 * - Scrollable list with custom scrollbar
 * - Responsive design
 *
 * @param props - Component props
 * @returns Rendered task board component
 *
 * @example
 * ```tsx
 * <TaskBoard
 *   statics={calendarStatistics}
 *   currentDate={new Date()}
 * />
 * ```
 */
export const TaskBoard: React.FC<TaskBoardProps> = ({ statics, currentDate }) => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Sorted and filtered task list
   */
  const filteredList = useMemo(() => {
    if (!statics?.monthlyNotes) return [];

    const toTimestamp = (date: Date | string | undefined): number => {
      const timestamp = date ? Date.parse(date.toString()) : NaN;
      return Number.isFinite(timestamp) ? timestamp : Number.POSITIVE_INFINITY;
    };

    return [...statics.monthlyNotes].sort((a, b) => {
      // Sort completed tasks to the bottom
      if (Boolean(a.completion?.isCompleted) !== Boolean(b.completion?.isCompleted)) {
        return a.completion?.isCompleted ? 1 : -1;
      }

      // Sort by due date
      return toTimestamp(a.completion?.dueDate) - toTimestamp(b.completion?.dueDate);
    });
  }, [statics?.monthlyNotes]);

  /**
   * Date calculations for categorizing tasks
   */
  const { today, tomorrow, dayAfterTomorrow } = useMemo(() => {
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    const tomorrowDate = new Date(todayDate);
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);

    const dayAfterTomorrowDate = new Date(tomorrowDate);
    dayAfterTomorrowDate.setDate(dayAfterTomorrowDate.getDate() + 1);

    return {
      today: todayDate,
      tomorrow: tomorrowDate,
      dayAfterTomorrow: dayAfterTomorrowDate,
    };
  }, []);

  /**
   * Categorized task lists
   */
  const { todaysTasks, tomorrowsTasks, pastTasks, upcomingTasks } = useMemo(() => {
    const todaysTasksList = filteredList.filter((note) => {
      if (!note.completion?.dueDate) return false;
      const dueDate = new Date(note.completion.dueDate);
      return dueDate >= today && dueDate < tomorrow;
    });

    const tomorrowsTasksList = filteredList.filter((note) => {
      if (!note.completion?.dueDate) return false;
      const dueDate = new Date(note.completion.dueDate);
      return dueDate >= tomorrow && dueDate < dayAfterTomorrow;
    });

    const pastTasksList = filteredList.filter((note) => {
      if (!note.completion?.dueDate) return false;
      const dueDate = new Date(note.completion.dueDate);
      return dueDate < today;
    });

    const upcomingTasksList = filteredList.filter((note) => {
      if (!note.completion?.dueDate) return false;
      const dueDate = new Date(note.completion.dueDate);
      return dueDate >= dayAfterTomorrow;
    });

    return {
      todaysTasks: todaysTasksList,
      tomorrowsTasks: tomorrowsTasksList,
      pastTasks: pastTasksList,
      upcomingTasks: upcomingTasksList,
    };
  }, [filteredList, today, tomorrow, dayAfterTomorrow]);

  /**
   * Handle toggle task completion
   */
  const handleToggleDone = useCallback(
    (noteId: string, isCompleted: boolean) => {
      const updatedNote = {
        completion: {
          isCompleted,
        },
      };

      dispatch(
        updateNote({
          noteId,
          noteData: updatedNote,
        }),
      ).then(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        dispatch(getStatics({ year, month }));
      });
    },
    [dispatch, currentDate],
  );

  /**
   * Handle delete task
   */
  const handleDelete = useCallback(
    (noteId: string) => {
      dispatch(deleteNote(noteId)).then(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        dispatch(getStatics({ year, month }));
      });
    },
    [dispatch, currentDate],
  );

  const hasNoTasks = [todaysTasks, tomorrowsTasks, upcomingTasks, pastTasks].every(
    (arr) => arr.length === 0,
  );

  const categoryColors = useMemo(
    () => ({
      today: theme.palette.category?.reminder || theme.palette.primary.main,
      tomorrow: theme.palette.category?.task || theme.palette.secondary.main,
      past: theme.palette.error.main,
    }),
    [theme],
  );

  return (
    <Paper sx={styles.container}>
      <Typography variant="h6" fontSize="1rem" fontWeight={600} sx={styles.header}>
        <strong>{currentDate.toLocaleString('en-US', { month: 'long' })}</strong>
        <span>Tasks & Reminders</span>
      </Typography>

      <Box sx={styles.scrollContainer}>
        {hasNoTasks ? (
          <Typography variant="body2" sx={styles.emptyMessage}>
            No tasks or reminders this month.
          </Typography>
        ) : (
          <List sx={{ padding: 0 }}>
            <TaskSection
              title="Today"
              tasks={todaysTasks}
              color={categoryColors.today}
              showMarginTop={false}
              onToggleDone={handleToggleDone}
              onDelete={handleDelete}
              theme={theme}
            />

            <TaskSection
              title="Tomorrow"
              tasks={tomorrowsTasks}
              color={categoryColors.tomorrow}
              showMarginTop={todaysTasks.length > 0}
              onToggleDone={handleToggleDone}
              onDelete={handleDelete}
              theme={theme}
            />

            <TaskSection
              title="Upcoming"
              tasks={upcomingTasks}
              showMarginTop={todaysTasks.length > 0 || tomorrowsTasks.length > 0}
              onToggleDone={handleToggleDone}
              onDelete={handleDelete}
              theme={theme}
            />

            <TaskSection
              title="Past"
              tasks={pastTasks}
              color={categoryColors.past}
              showMarginTop={
                todaysTasks.length > 0 || tomorrowsTasks.length > 0 || upcomingTasks.length > 0
              }
              onToggleDone={handleToggleDone}
              onDelete={handleDelete}
              theme={theme}
            />
          </List>
        )}
      </Box>
    </Paper>
  );
};

// Default export for backward compatibility
export default TaskBoard;
