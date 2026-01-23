/**
 * Search Bar Component
 * Search input for filtering calendar events
 */

import React, { useMemo, useCallback, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  InputBase,
  useTheme,
  type Theme,
  type SxProps,
  type InputBaseProps,
} from '@mui/material';

/**
 * Props for SearchBar component
 */
interface SearchBarProps {
  /**
   * Current search value
   */
  value?: string;

  /**
   * Callback when search value changes
   */
  onChange?: (value: string) => void;

  /**
   * Callback when search is submitted
   */
  onSearch?: (value: string) => void;

  /**
   * Placeholder text
   */
  placeholder?: string;

  /**
   * Additional props for InputBase component
   */
  inputProps?: Partial<InputBaseProps>;
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  container: {
    display: 'flex',
    alignItems: 'center',
    width: { xs: '100%', sm: '17.5rem' },
    height: '2.625rem',
    borderRadius: '1.5625rem',
    border: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
    px: 2,
    ml: 'auto',
    mb: 4,
    transition: 'border-color 0.2s',
    '&:hover': {
      borderColor: theme.palette.border?.strong || theme.palette.divider,
    },
    '&:focus-within': {
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 0 2px ${theme.palette.primary.main}20`,
    },
  } as SxProps<Theme>,

  searchIcon: {
    color: theme.palette.text.secondary,
    mr: 1,
  } as SxProps<Theme>,

  input: {
    flex: 1,
    fontSize: '0.875rem',
    '& input': {
      padding: 0,
    },
  } as SxProps<Theme>,
});

/**
 * Search Bar Component
 *
 * A search input component for filtering calendar events with:
 * - Search icon indicator
 * - Responsive width
 * - Focus states
 * - Keyboard support
 * - Customizable placeholder
 *
 * Features:
 * - Controlled or uncontrolled input
 * - Enter key submission
 * - Hover and focus visual feedback
 * - Mobile-responsive design
 *
 * @param props - Component props
 * @returns Rendered search bar component
 *
 * @example
 * ```tsx
 * // Uncontrolled (default)
 * <SearchBar placeholder="Search events..." />
 *
 * // Controlled with callbacks
 * <SearchBar
 *   value={searchQuery}
 *   onChange={(value) => setSearchQuery(value)}
 *   onSearch={(value) => filterEvents(value)}
 *   placeholder="Find Events"
 * />
 * ```
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  value: controlledValue,
  onChange,
  onSearch,
  placeholder = 'Find Events',
  inputProps,
}) => {
  const theme = useTheme();

  // Local state for uncontrolled mode
  const [localValue, setLocalValue] = useState('');

  // Determine if component is controlled
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : localValue;

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Handle input change
   */
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;

      if (!isControlled) {
        setLocalValue(newValue);
      }

      onChange?.(newValue);
    },
    [isControlled, onChange],
  );

  /**
   * Handle keyboard events
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        onSearch?.(value);
      }
    },
    [value, onSearch],
  );

  /**
   * Handle input blur
   */
  const handleBlur = useCallback(() => {
    // Optionally trigger search on blur
    if (value && onSearch) {
      onSearch(value);
    }
  }, [value, onSearch]);

  return (
    <Box sx={styles.container}>
      <SearchIcon sx={styles.searchIcon} />
      <InputBase
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        sx={styles.input}
        inputProps={{
          'aria-label': 'search events',
          ...inputProps?.inputProps,
        }}
        {...inputProps}
      />
    </Box>
  );
};

// Default export for backward compatibility
export default SearchBar;
