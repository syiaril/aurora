export const LOADING_CONFIG = {
  // Minimum time the loading screen will stay visible (ms)
  // Ensures the cinematic experience isn't skipped too fast if network is fast
  minLoadingTime: 3500,
  
  // Maximum time before we auto-complete to prevent infinite hangs
  maxLoadingTime: 10000,
  
  // Smoothness of progress bar updates (ms)
  progressUpdateInterval: 50,
} as const;
