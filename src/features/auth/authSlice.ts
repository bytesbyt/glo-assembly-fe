/**
 * Auth Slice
 * Redux slice for authentication state management
 */

import { createSlice, createAsyncThunk, isAnyOf, type PayloadAction } from '@reduxjs/toolkit';

import type {
  AuthState,
  LoginRequest,
  RegisterRequest,
  GoogleAuthRequest,
} from '@/features/auth/types';
import { showToast } from '@/features/toast/toastSlice';
import type { User } from '@/models/user.model';
import { api, extractErrorMessage } from '@/utils/api';

/**
 * Auth API response types
 */
interface AuthResponse {
  message: string;
  token?: string;
  user: User;
}

interface RegisterResponse {
  message: string;
  user: User;
}

interface HydrateResponse {
  message?: string;
  user: User | null;
}

/**
 * Initial state for auth slice
 */
const initialState: AuthState = {
  user: null,
  token: typeof window !== 'undefined' ? sessionStorage.getItem('token') : null,
  isLoading: false,
  error: null,
};

/**
 * Register new user
 */
export const register = createAsyncThunk<
  RegisterResponse,
  RegisterRequest,
  { rejectValue: string }
>('auth/register', async ({ name, email, password }, { rejectWithValue, dispatch }) => {
  try {
    const { data } = await api.post<RegisterResponse>('/auth/register', {
      name,
      email,
      password,
    });
    dispatch(
      showToast({
        message: data.message,
        severity: 'success',
      }),
    );

    return data;
  } catch (error) {
    return rejectWithValue(extractErrorMessage(error));
  }
});

/**
 * Login user with email and password
 */
export const login = createAsyncThunk<AuthResponse, LoginRequest, { rejectValue: string }>(
  'auth/login',
  async ({ email, password }, { rejectWithValue, dispatch }) => {
    try {
      const { data } = await api.post<AuthResponse>('/auth/login', {
        email,
        password,
      });
      dispatch(
        showToast({
          message: data.message,
          severity: 'success',
        }),
      );

      return data;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error));
    }
  },
);

/**
 * Login user with Google OAuth
 */
export const googleLogin = createAsyncThunk<
  AuthResponse,
  GoogleAuthRequest,
  { rejectValue: string }
>('auth/google', async ({ code }, { rejectWithValue, dispatch }) => {
  try {
    const { data } = await api.post<AuthResponse>('/auth/google', { code });
    dispatch(
      showToast({
        message: data.message,
        severity: 'success',
      }),
    );

    return data;
  } catch (error) {
    return rejectWithValue(extractErrorMessage(error));
  }
});

/**
 * Hydrate user session from token
 */
export const hydrate = createAsyncThunk<HydrateResponse, void, { rejectValue: string }>(
  'auth/hydrate',
  async (_, { rejectWithValue }) => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        return { user: null };
      }

      const { data } = await api.get<HydrateResponse>('/auth/hydrate');
      return data;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error));
    }
  },
);

/**
 * Auth slice
 */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Clear authentication error
     */
    clearError(state) {
      state.error = null;
    },

    /**
     * Logout user and clear session
     */
    logout(state) {
      state.user = null;
      state.token = null;
      sessionStorage.removeItem('token');
    },

    /**
     * Set auth token (for testing or manual override)
     */
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      if (action.payload) {
        sessionStorage.setItem('token', action.payload);
      } else {
        sessionStorage.removeItem('token');
      }
    },

    /**
     * Update user profile
     */
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Register cases
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
        // Note: Register doesn't automatically log in the user
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Registration failed';
      })

      // Hydrate cases
      .addCase(hydrate.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(hydrate.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
      })
      .addCase(hydrate.rejected, (state) => {
        state.isLoading = false;
        // Silent fail - user is not authenticated
        state.user = null;
        state.token = null;
        sessionStorage.removeItem('token');
      })

      // Login cases (both email and Google)
      .addMatcher(isAnyOf(login.pending, googleLogin.pending), (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(isAnyOf(login.fulfilled, googleLogin.fulfilled), (state, action) => {
        state.isLoading = false;
        state.error = null;
        const { user, token } = action.payload;
        state.user = user;
        state.token = token ?? null;
        if (token) {
          sessionStorage.setItem('token', token);
        }
      })
      .addMatcher(isAnyOf(login.rejected, googleLogin.rejected), (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Login failed';
      });
  },
});

// Export actions
export const { clearError, logout, setToken, updateUser } = authSlice.actions;

// Export reducer
export default authSlice.reducer;

// Selectors
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectToken = (state: { auth: AuthState }) => state.auth.token;
export const selectIsAuthenticated = (state: { auth: AuthState }) => Boolean(state.auth.token);
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
