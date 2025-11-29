/**
 * Loading Screen Component
 * Displays a loading indicator for Suspense fallback
 */

import { Box, CircularProgress, Typography } from '@mui/material';

interface LoadingScreenProps {
  message?: string;
  fullScreen?: boolean;
}

/**
 * Loading screen component for Suspense boundaries
 * Can be used as full screen or inline loading indicator
 */
const LoadingScreen = ({ message = 'Loading...', fullScreen = true }: LoadingScreenProps) => {
  const containerProps = fullScreen
    ? {
        position: 'fixed' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        bgcolor: 'background.default',
        zIndex: 9999,
      }
    : {
        py: 4,
      };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        ...containerProps,
      }}
    >
      <CircularProgress size={fullScreen ? 48 : 32} thickness={4} />

      <Typography variant={fullScreen ? 'h6' : 'body2'} color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingScreen;
