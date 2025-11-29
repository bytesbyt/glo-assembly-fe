# Type Architecture Documentation

## Overview
This document describes the TypeScript type organization for the Glo Assembly application, following a hybrid approach that combines shared domain models with feature-specific types.

## Directory Structure

```
src/
├── models/                      # Shared domain models
│   ├── user.model.ts           # User entity (shared across app)
│   ├── note.model.ts           # Note entity (shared across app)
│   ├── auth.model.ts           # Authentication domain types
│   ├── calendar.model.ts       # Calendar domain types
│   ├── common.model.ts         # Common shared types
│   └── index.ts                # Barrel export
│
├── types/                       # Shared utility types
│   ├── redux.types.ts          # Redux store, actions, thunks
│   ├── api.types.ts            # HTTP, requests, responses
│   ├── component.types.ts      # Reusable component props
│   ├── env.types.ts            # Environment variables
│   ├── utility.types.ts        # TypeScript utility types
│   ├── validation.types.ts     # Form validation types
│   ├── date.types.ts           # Date handling types
│   ├── navigation.types.ts     # Navigation and routing types
│   ├── cloudinary.types.ts     # Cloudinary integration types
│   └── index.ts                # Barrel export
│
├── features/                    # Feature-specific types
│   ├── auth/
│   │   ├── authSlice.js
│   │   └── types.ts            # Auth forms, validation, hooks
│   ├── notes/
│   │   ├── noteSlice.js
│   │   └── types.ts            # Note editor, filters, views
│   └── toast/
│       ├── toastSlice.jsx
│       └── types.ts            # Toast config, actions
│
├── pages/
│   ├── CalendarPage/
│   │   ├── CalendarPage.jsx
│   │   └── types.ts            # Calendar views, events, heatmap
│   └── CollectionPage/
│       └── components/
│           ├── NoteCard.tsx    # Component with inline prop types
│           ├── NoteDetail.tsx  # Component with inline prop types
│           └── NoteDetailHeader.tsx # Component with inline prop types
│
└── theme/
    └── types.ts                 # Theme configuration types
```

**Note**: The `api.model.ts` file was removed as it contained unused duplicate types. All API-related types are properly organized in `types/api.types.ts`.

## Type Organization Principles

### 1. Shared Domain Models (`/models`)
**Purpose**: Core business entities used across multiple features

**What goes here**:
- Database entities (User, Note)
- Domain enums and constants (NoteCategory, UserRole)
- Business logic interfaces
- Shared validation rules
- Domain-specific helpers

**Examples**:
```typescript
// models/note.model.ts
export interface Note {
  _id: string;
  userId: string;
  title: string;
  content: string;
  category: CategoryInfo;
}

export enum NoteCategory {
  TASK = 'Task',
  IDEA = 'Idea',
  // ...
}
```

### 2. Shared Utility Types (`/types`)
**Purpose**: Technical/infrastructure types not tied to business logic

**What goes here**:
- Framework-specific types (Redux, React)
- HTTP/API communication types
- Environment configuration
- Generic TypeScript utilities
- Reusable component prop types

**Examples**:
```typescript
// types/api.types.ts
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// types/redux.types.ts
export interface RootState {
  auth: AuthState;
  notes: NotesState;
}
```

### 3. Feature-Specific Types (`/features/*/types.ts`)
**Purpose**: Types only used within a specific feature

**What goes here**:
- Feature state interfaces
- Component props for that feature
- Form data structures
- Local API payloads
- Feature-specific hooks
- UI state types

**Examples**:
```typescript
// features/notes/types.ts
export interface NoteEditorProps {
  note?: Note;
  onSave: (data: NoteFormData) => void;
}

export interface NotesFilterState {
  searchQuery: string;
  categories: NoteCategory[];
}
```

## Import Guidelines

### Using Path Aliases
```typescript
// ✅ Good - Using path aliases
import { User, Note } from '@/models';
import { ApiResponse } from '@/types';
import { LoginFormData } from '@/features/auth/types';

// ❌ Bad - Relative imports
import { User } from '../../models/user.model';
```

### Type-Only Imports
```typescript
// ✅ Good - Type-only imports for better tree-shaking
import type { User } from '@/models/user.model';
import type { RootState } from '@/types/redux.types';
```

## Decision Tree: Where to Put a Type

```
Is the type used by multiple features?
├─ YES → Is it a business entity/domain model?
│        ├─ YES → Put in /models
│        └─ NO → Is it a technical/utility type?
│                 ├─ YES → Put in /types
│                 └─ NO → Put in /models/common.model.ts
└─ NO → Put in /features/[feature]/types.ts
```

## Migration from JavaScript

### Current Status
- ✅ TypeScript configuration set up
- ✅ Path aliases configured
- ✅ Type definitions created
- ✅ Core components converted to .tsx (App, Layout, Navigation)
- ✅ Duplicate types resolved and consolidated
- ✅ Component prop types properly defined
- ✅ No `any` types in converted files
- ⏳ Some components still in .jsx (ongoing conversion)

### Recent Updates (November 2024)
- **Removed duplicate types**: Consolidated LoginFormData, RegisterFormData, NoteCardProps, DateRange, BreadcrumbItem, ThemeConfig
- **Deleted unused files**: Removed `api.model.ts` which contained unused duplicate types
- **Converted to TypeScript**: NoteCard.tsx, NoteDetail.tsx, NoteDetailHeader.tsx with full type safety
- **Fixed type exports**: Proper re-exports in validation.types.ts and env.types.ts
- **Improved type safety**: Replaced all `any` types with proper generic types in dateUtils.ts

### Next Steps for Full TypeScript Migration

1. **Convert React components to TypeScript**:
   ```bash
   # Rename .jsx to .tsx
   mv component.jsx component.tsx
   ```

2. **Add types to existing components**:
   ```typescript
   // Before (LoginForm.jsx)
   export default function LoginForm({ onSubmit }) {
   
   // After (LoginForm.tsx)
   import { LoginFormProps } from './types';
   export default function LoginForm({ onSubmit }: LoginFormProps) {
   ```

3. **Type Redux hooks**:
   ```typescript
   // hooks/redux.ts
   import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
   import type { RootState, AppDispatch } from '@/types';
   
   export const useAppDispatch = () => useDispatch<AppDispatch>();
   export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
   ```

4. **Update slice files to use types**:
   ```typescript
   // features/auth/authSlice.ts
   import { createSlice, PayloadAction } from '@reduxjs/toolkit';
   import { AuthState, LoginRequest } from './types';
   ```

## Benefits of This Structure

1. **Encapsulation**: Feature-specific types stay with their features
2. **Reusability**: Shared types are easily discoverable
3. **Maintainability**: Changes to feature types don't affect other features
4. **Scalability**: New features can be added with their own types
5. **Type Safety**: Full TypeScript support with IntelliSense
6. **Clean Imports**: Path aliases make imports cleaner

## Type Safety Checklist

- [x] All API responses typed
- [x] Form data structures defined  
- [x] Component props interfaces created
- [x] Redux state fully typed
- [x] Event handlers properly typed
- [ ] Custom hooks return types defined (partially done)
- [x] Environment variables typed
- [x] No `any` types in converted TypeScript files
- [x] All duplicate types resolved

## Common Type Patterns

### API Response Wrapper
```typescript
const response = await api.get<ApiResponse<Note[]>>('/notes');
if (response.data.success) {
  const notes: Note[] = response.data.data;
}
```

### Form Handling
```typescript
const handleSubmit = async (data: LoginFormData) => {
  const result = await dispatch(login(data)).unwrap();
};
```

### Component Props with Children
```typescript
interface LayoutProps extends PropsWithChildren {
  title: string;
}
```

### Redux Action Creators
```typescript
export const fetchNotes = createAsyncThunk<
  Note[],                    // Return type
  GetNotesParams,            // Argument type
  { rejectValue: string }    // ThunkAPI config
>('notes/fetch', async (params) => {
  // ...
});
```

## Avoiding Duplicate Types

### Best Practices to Prevent Duplicates

1. **Check existing types before creating new ones**:
   ```typescript
   // Before creating a new type, search for existing similar types:
   // - Check /models for domain entities
   // - Check /types for utility types  
   // - Check feature-specific types.ts files
   ```

2. **Use re-exports instead of duplication**:
   ```typescript
   // ✅ Good - Re-export from original location
   // validation.types.ts
   export type { LoginFormData, RegisterFormData } from '@/features/auth/types';
   
   // ❌ Bad - Duplicate definition
   export interface LoginFormData { /* duplicate definition */ }
   ```

3. **Component props stay with components**:
   ```typescript
   // ✅ Good - Props defined in component file
   // NoteCard.tsx
   interface NoteCardProps { /* ... */ }
   export const NoteCard: React.FC<NoteCardProps> = () => { /* ... */ }
   
   // ❌ Bad - Props in separate types file when only used by one component
   // types.ts
   export interface NoteCardProps { /* ... */ }
   ```

4. **Consolidate related types**:
   ```typescript
   // ✅ Good - Related types in one place
   // theme/types.ts
   export interface ThemeConfig {
     defaultMode?: 'light' | 'dark' | 'system';
     primaryColor?: string;
     // All theme-related config
   }
   
   // ❌ Bad - Theme types scattered across files
   // env.types.ts: ThemeConfig
   // component.types.ts: ThemeMode
   // settings.types.ts: ThemePreferences
   ```

### Common Duplicate Type Patterns to Avoid

| Type Pattern | Where It Should Live | Common Duplicates |
|-------------|---------------------|-------------------|
| Form data types | `/features/[feature]/types.ts` | LoginFormData, RegisterFormData |
| Component props | In the component file itself | NoteCardProps, ButtonProps |
| API response types | `/types/api.types.ts` | ApiResponse, ErrorResponse |
| Date/time types | `/types/date.types.ts` | DateRange, DateFormat |
| Theme types | `/theme/types.ts` | ThemeConfig, ThemeMode |

## Maintenance Notes

- Keep feature types close to where they're used
- Regularly review shared types for actual sharing needs
- Document complex type relationships
- Use descriptive names for type parameters
- Consider using Zod for runtime validation alongside TypeScript types
- Run periodic duplicate type audits using TypeScript compiler diagnostics
- When refactoring, check for types that can be consolidated