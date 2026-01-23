/**
 * React Component Types
 * Shared types for React components and props
 */

import type {
  CSSProperties,
  ReactNode,
  MouseEvent,
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
} from 'react';

import type { SelectOption } from '@/models/common.model';

import type { SxProps, Theme } from '@mui/material/styles';

// Re-export for external use
export type { SelectOption } from '@/models/common.model';

// ============================================
// Base Component Props
// ============================================

/**
 * Base props for all components
 */
export interface BaseComponentProps {
  className?: string;
  style?: CSSProperties;
  id?: string;
  testId?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  'aria-hidden'?: boolean;
}

/**
 * Props with children
 */
export interface PropsWithChildren extends BaseComponentProps {
  children: ReactNode;
}

/**
 * MUI component props
 */
export interface MuiComponentProps extends BaseComponentProps {
  sx?: SxProps<Theme>;
}

// ============================================
// Layout Component Props
// ============================================

/**
 * Container props
 */
export interface ContainerProps extends PropsWithChildren {
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  disableGutters?: boolean;
  fixed?: boolean;
}

/**
 * Grid props
 */
export interface GridProps extends PropsWithChildren {
  container?: boolean;
  item?: boolean;
  spacing?: number;
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?:
    | 'flex-start'
    | 'center'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  xs?: number | 'auto';
  sm?: number | 'auto';
  md?: number | 'auto';
  lg?: number | 'auto';
  xl?: number | 'auto';
}

/**
 * Stack props
 */
export interface StackProps extends PropsWithChildren {
  direction?: 'row' | 'column';
  spacing?: number | string;
  divider?: ReactNode;
  useFlexGap?: boolean;
}

// ============================================
// Form Component Props
// ============================================

/**
 * Form field props
 */
export interface FormFieldProps<T = string> extends BaseComponentProps {
  name: string;
  label?: string;
  value: T;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  onChange: (value: T) => void;
  onBlur?: () => void;
  onFocus?: () => void;
}

/**
 * Text input props
 */
export interface TextInputProps extends FormFieldProps<string> {
  type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search';
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  autoComplete?: string;
  multiline?: boolean;
  rows?: number;
  rowsMax?: number;
}

/**
 * Select props
 */
export interface SelectProps<T = string> extends FormFieldProps<T> {
  options: SelectOption<T>[];
  multiple?: boolean;
  native?: boolean;
  displayEmpty?: boolean;
  renderValue?: (value: T) => ReactNode;
}

/**
 * Checkbox props
 */
export interface CheckboxProps extends Omit<FormFieldProps<boolean>, 'value' | 'onChange'> {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
}

/**
 * Radio group props
 */
export interface RadioGroupProps<T = string> extends FormFieldProps<T> {
  options: RadioOption<T>[];
  row?: boolean;
}

/**
 * Radio option
 */
export interface RadioOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

/**
 * Form props
 */
export interface FormProps extends BaseComponentProps {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset?: () => void;
  noValidate?: boolean;
  autoComplete?: 'on' | 'off';
}

// ============================================
// Button Component Props
// ============================================

/**
 * Button props
 */
export interface ButtonProps extends BaseComponentProps {
  variant?: 'text' | 'outlined' | 'contained';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Icon button props
 */
export interface IconButtonProps
  extends Omit<ButtonProps, 'variant' | 'fullWidth' | 'startIcon' | 'endIcon'> {
  'aria-label': string; // Required for accessibility
  edge?: 'start' | 'end' | false;
}

// ============================================
// Navigation Component Props
// ============================================

/**
 * Link props
 */
export interface LinkProps extends BaseComponentProps {
  href: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;
  underline?: 'none' | 'hover' | 'always';
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Menu props
 */
export interface MenuProps extends BaseComponentProps {
  open: boolean;
  anchorEl?: HTMLElement | null;
  onClose: () => void;
  anchorOrigin?: {
    vertical: 'top' | 'center' | 'bottom';
    horizontal: 'left' | 'center' | 'right';
  };
  transformOrigin?: {
    vertical: 'top' | 'center' | 'bottom';
    horizontal: 'left' | 'center' | 'right';
  };
}

/**
 * Menu item props
 */
export interface MenuItemProps extends BaseComponentProps {
  onClick?: (event: MouseEvent<HTMLLIElement>) => void;
  selected?: boolean;
  disabled?: boolean;
  divider?: boolean;
}

/**
 * Breadcrumb item
 */
export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

// ============================================
// Modal/Dialog Component Props
// ============================================

/**
 * Modal props
 */
export interface ModalProps extends BaseComponentProps {
  open: boolean;
  onClose: (event?: {}, reason?: 'backdropClick' | 'escapeKeyDown') => void;
  title?: ReactNode;
  description?: string;
  actions?: ReactNode;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
  fullWidth?: boolean;
  fullScreen?: boolean;
  disableBackdropClick?: boolean;
  disableEscapeKeyDown?: boolean;
  keepMounted?: boolean;
}

/**
 * Dialog action
 */
export interface DialogAction {
  label: string;
  onClick: () => void | Promise<void>;
  color?: 'primary' | 'secondary' | 'error';
  variant?: 'text' | 'outlined' | 'contained';
  disabled?: boolean;
  loading?: boolean;
}

// ============================================
// Data Display Component Props
// ============================================

/**
 * Table props
 */
export interface TableProps<T> extends BaseComponentProps {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: keyof T | ((row: T) => string | number);
  onRowClick?: (row: T) => void;
  selectable?: boolean;
  selected?: T[];
  onSelectionChange?: (selected: T[]) => void;
  sortable?: boolean;
  pagination?: TablePagination;
  loading?: boolean;
  emptyMessage?: string;
}

/**
 * Table column
 */
export interface TableColumn<T> {
  field: keyof T | string;
  headerName: string;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  filterable?: boolean;
  renderCell?: <V = unknown>(value: V, row: T) => ReactNode;
  headerClassName?: string;
  cellClassName?: string | (<V = unknown>(value: V, row: T) => string);
}

/**
 * Table pagination
 */
export interface TablePagination {
  page: number;
  rowsPerPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  rowsPerPageOptions?: number[];
}

/**
 * Card props
 */
export interface CardProps extends PropsWithChildren {
  elevation?: number;
  variant?: 'elevation' | 'outlined';
  square?: boolean;
  raised?: boolean;
  onClick?: () => void;
}

/**
 * List props
 */
export interface ListProps<T> extends BaseComponentProps {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T, index: number) => string | number;
  emptyComponent?: ReactNode;
  headerComponent?: ReactNode;
  footerComponent?: ReactNode;
  ItemSeparatorComponent?: ReactNode;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
}

// ============================================
// Error Boundary Component Props
// ============================================

/**
 * Error Boundary props
 */
export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

/**
 * Error Boundary state
 */
export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

// ============================================
// Feedback Component Props
// ============================================

/**
 * Alert props
 */
export interface AlertProps extends PropsWithChildren {
  severity: 'error' | 'warning' | 'info' | 'success';
  variant?: 'filled' | 'outlined' | 'standard';
  onClose?: () => void;
  action?: ReactNode;
  icon?: ReactNode | false;
}

/**
 * Snackbar props
 */
export interface SnackbarProps {
  open: boolean;
  message: ReactNode;
  autoHideDuration?: number | null;
  onClose: (event?: React.SyntheticEvent | Event, reason?: string) => void;
  action?: ReactNode;
  anchorOrigin?: {
    vertical: 'top' | 'bottom';
    horizontal: 'left' | 'center' | 'right';
  };
}

/**
 * Progress props
 */
export interface ProgressProps extends BaseComponentProps {
  value?: number;
  variant?: 'determinate' | 'indeterminate';
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  size?: number | string;
}

// ============================================
// Event Handlers
// ============================================

/**
 * Common event handlers
 */
export interface EventHandlers {
  onClick?: (event: MouseEvent) => void;
  onChange?: (event: ChangeEvent) => void;
  onSubmit?: (event: FormEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  onKeyUp?: (event: KeyboardEvent) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

// ============================================
// Hook Return Types
// ============================================

/**
 * Use toggle hook return
 */
export interface UseToggleReturn {
  value: boolean;
  toggle: () => void;
  setTrue: () => void;
  setFalse: () => void;
  setValue: (value: boolean) => void;
}

/**
 * Use async hook return
 */
export interface UseAsyncReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  execute: <TArgs extends unknown[]>(...args: TArgs) => Promise<T>;
  reset: () => void;
}

/**
 * Use form hook return
 */
export interface UseFormReturn<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  isSubmitting: boolean;
  handleChange: <K extends keyof T>(field: K, value: T[K]) => void;
  handleBlur: (field: keyof T) => void;
  handleSubmit: (onSubmit: (values: T) => void | Promise<void>) => void;
  reset: () => void;
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldError: (field: keyof T, error: string) => void;
}
