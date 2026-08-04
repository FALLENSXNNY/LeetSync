export const APP_NAME = 'LeetSync';
export const APP_VERSION = '0.1.0';

export const POPUP_WIDTH = 380;
export const POPUP_HEIGHT = 600;

export const LEETCODE_URL_PATTERN = 'https://leetcode.com/problems/*';

export const GITHUB_API_BASE_URL = 'https://api.github.com';
export const GITHUB_WEB_BASE_URL = 'https://github.com';
export const GITHUB_OAUTH_AUTHORIZE_URL =
  'https://github.com/login/oauth/authorize';

export const STORAGE_KEYS = {
  settings: 'settings',
  authentication: 'authentication',
  repository: 'repository',
  syncHistory: 'syncHistory',
  preferences: 'preferences',
  theme: 'theme',
} as const;
