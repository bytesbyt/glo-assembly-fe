/**
 * Navigation-related types and interfaces
 */

import type { ReactElement } from 'react';

/**
 * Base navigation item interface
 */
export interface BaseNavigationItem {
  id: string;
  icon: ReactElement;
}

/**
 * Sidebar navigation item (LeftNavigation)
 */
export interface SidebarNavigationItem extends BaseNavigationItem {
  title: string;
  path: string;
  ariaLabel: string;
}

/**
 * Drawer navigation item (TopNavigation mobile menu)
 */
export interface DrawerNavigationItem extends BaseNavigationItem {
  label: string;
  onClick: () => void;
}

/**
 * Route state for navigation
 */
export interface RouteState {
  from?: string;
  message?: string;
  requiredRole?: string | string[];
}
