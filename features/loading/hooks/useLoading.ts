import { useLoadingContext } from '@/providers/LoadingProvider';

export function useLoading() {
  const context = useLoadingContext();
  
  return {
    progress: context.progress,
    status: context.status,
    currentMessage: context.currentMessage,
    isReady: context.status === 'ready',
    start: context.start,
    finish: context.finish,
    skip: context.skip,
  };
}
