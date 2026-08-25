import { LOADING_MESSAGES, FALLBACK_MESSAGE } from '../constants/messages';

/**
 * Gets the appropriate loading message based on current progress.
 * @param progress Current progress percentage (0-100)
 */
export function formatLoadingMessage(progress: number): string {
  const messageObj = LOADING_MESSAGES.find(
    (msg) => progress >= msg.minProgress && progress <= msg.maxProgress
  );
  
  return messageObj ? messageObj.text : FALLBACK_MESSAGE;
}
