/**
 * Footer Component
 * Application footer with navigation links and company information
 */

import React, { useCallback, useMemo, type KeyboardEvent } from 'react';
import { Link, Typography, Box, useTheme, Grid, type Theme, type SxProps } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import LogoDark from '../assets/tm_side_black0.png';
import LogoLight from '../assets/tm_side_white0.png';

/**
 * Footer link configuration
 */
interface FooterLink {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
}

/**
 * Footer section configuration
 */
interface FooterSection {
  id: string;
  title: string;
  links: FooterLink[];
}

/**
 * Style configurations
 */
const createStyles = (theme: Theme) => ({
  rootContainer: {
    backgroundColor: theme.palette.background.default,
    paddingInline: 3,
    paddingTop: 4,
  } as SxProps<Theme>,

  innerContainer: {
    backgroundColor: theme.palette.background.paper,
    borderRadius: '24px 24px 0 0',
    padding: '24px 54.5px',
  } as SxProps<Theme>,

  sectionContainer: {
    paddingBottom: 4,
  } as SxProps<Theme>,

  logoContainer: {
    display: 'flex',
    alignItems: 'flex-start',
  } as SxProps<Theme>,

  logo: {
    mt: '4px',
    width: '80px',
    objectFit: 'contain',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    '&:hover': {
      opacity: 0.8,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  sectionTitle: {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    marginBottom: '12px',
  } as SxProps<Theme>,

  footerLink: {
    fontSize: '14px',
    color: theme.palette.text.secondary,
    marginBottom: '8px',
    cursor: 'pointer',
    transition: 'color 0.2s',
    '&:hover': {
      color: theme.palette.text.primary,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,

  bottomSection: {
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 3,
    borderTop: `1px solid ${theme.palette.border?.default || theme.palette.divider}`,
  } as SxProps<Theme>,

  copyright: {
    fontSize: '14px',
    color: theme.palette.text.secondary,
    cursor: 'default',
  } as SxProps<Theme>,

  legalLinks: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  } as SxProps<Theme>,

  legalLink: {
    fontSize: '14px',
    color: theme.palette.text.secondary,
    '&:hover': {
      color: theme.palette.text.primary,
    },
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: 1,
    },
  } as SxProps<Theme>,
});

/**
 * Footer Link Component
 */
const FooterLinkItem: React.FC<{
  link: FooterLink;
  styles: ReturnType<typeof createStyles>;
}> = React.memo(({ link, styles }) => {
  const handleClick = useCallback(() => {
    if (link.onClick) {
      link.onClick();
    } else if (link.href && !link.external) {
      // Internal navigation handled by router
    } else if (link.href && link.external) {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    }
  }, [link]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick],
  );

  return (
    <Typography
      component="div"
      role={link.href || link.onClick ? 'button' : undefined}
      tabIndex={link.href || link.onClick ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      sx={styles.footerLink}
      aria-label={link.label}
    >
      {link.label}
    </Typography>
  );
});

FooterLinkItem.displayName = 'FooterLinkItem';

/**
 * Footer Section Component
 */
const FooterSectionComponent: React.FC<{
  section: FooterSection;
  styles: ReturnType<typeof createStyles>;
}> = React.memo(({ section, styles }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
    <Typography sx={styles.sectionTitle}>{section.title}</Typography>
    {section.links.map((link) => (
      <FooterLinkItem key={link.id} link={link} styles={styles} />
    ))}
  </Box>
));

FooterSectionComponent.displayName = 'FooterSectionComponent';

/**
 * Footer Component
 *
 * Provides application footer with:
 * - Company logo with home navigation
 * - App download links
 * - Company information sections
 * - Help and contact links
 * - Legal links and copyright
 *
 * @returns Rendered footer component
 *
 * @example
 * ```tsx
 * <Footer />
 * ```
 */
export const Footer: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isDarkMode = theme.palette.mode === 'dark';

  // Memoized styles
  const styles = useMemo(() => createStyles(theme), [theme]);

  /**
   * Handle logo click navigation
   */
  const handleLogoClick = useCallback(() => {
    navigate('/');
  }, [navigate]);

  /**
   * Handle logo keyboard navigation
   */
  const handleLogoKeyDown = useCallback(
    (e: KeyboardEvent<HTMLImageElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigate('/');
      }
    },
    [navigate],
  );

  /**
   * Footer sections configuration
   */
  const footerSections: FooterSection[] = useMemo(
    () => [
      {
        id: 'apps',
        title: 'Our Apps',
        links: [
          { id: 'ios', label: 'iOS App', href: '#' },
          { id: 'android', label: 'Android App', href: '#' },
          { id: 'extension', label: 'Browser Extension', href: '#' },
        ],
      },
      {
        id: 'about',
        title: 'About',
        links: [
          { id: 'manifesto', label: 'Our Manifesto', href: '#' },
          { id: 'promise', label: 'Our Promise', href: '#' },
        ],
      },
      {
        id: 'help',
        title: 'Help & Contact',
        links: [
          {
            id: 'twitter',
            label: '@gloassembly on X',
            href: 'https://twitter.com/gloassembly',
            external: true,
          },
          { id: 'guides', label: 'Guides & Contact Form', href: '#' },
          { id: 'tutorials', label: 'Video Tutorials', href: '#' },
        ],
      },
    ],
    [],
  );

  /**
   * Legal links configuration
   */
  const legalLinks: FooterLink[] = useMemo(
    () => [
      { id: 'terms', label: 'Terms & Conditions', href: '#' },
      { id: 'privacy', label: 'Privacy Policy', href: '#' },
      { id: 'faq', label: 'FAQ', href: '#' },
    ],
    [],
  );

  return (
    <Box component="footer" sx={styles.rootContainer}>
      <Box sx={styles.innerContainer}>
        {/* Main content grid */}
        <Grid container spacing={2}>
          {/* Logo section */}
          <Grid item xs={6} md={3} sx={styles.sectionContainer}>
            <Box sx={styles.logoContainer}>
              <Box
                component="img"
                src={isDarkMode ? LogoLight : LogoDark}
                onClick={handleLogoClick}
                onKeyDown={handleLogoKeyDown}
                aria-label="Go to home"
                role="button"
                tabIndex={0}
                sx={styles.logo}
                alt="Glo Assembly Logo"
              />
            </Box>
          </Grid>

          {/* Footer sections */}
          {footerSections.map((section) => (
            <Grid key={section.id} item xs={6} md={3} sx={styles.sectionContainer}>
              <FooterSectionComponent section={section} styles={styles} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom section with copyright and legal links */}
        <Box sx={styles.bottomSection}>
          <Typography sx={styles.copyright}>
            © Glo Assembly, Inc. {new Date().getFullYear()}
          </Typography>

          <Box sx={styles.legalLinks}>
            {legalLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                underline="none"
                sx={styles.legalLink}
                aria-label={link.label}
              >
                {link.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

// Default export for backward compatibility
export default Footer;
