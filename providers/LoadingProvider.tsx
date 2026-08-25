'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { loadingPipeline } from '@/features/loading/services/loading-pipeline';
import { formatLoadingMessage } from '@/features/loading/utils/formatLoadingMessage';
import { LoadingStatus } from '@/features/loading/types';
import { LOADING_CONFIG } from '@/features/loading/constants/config';

interface LoadingProviderState {
  progress: number;
  status: LoadingStatus;
  currentMessage: string;
  start: () => void;
  finish: () => void;
  skip: () => void;
}

const LoadingContext = createContext<LoadingProviderState | undefined>(undefined);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<LoadingStatus>('idle');
  const [currentMessage, setCurrentMessage] = useState(formatLoadingMessage(0));

  const start = useCallback(() => {
    // Only start if we are idle
    if (status !== 'idle') return;
    
    setStatus('loading');
    
    // Default dummy tasks if none registered
    if (loadingPipeline.getTasks().length === 0) {
      loadingPipeline.registerTask({
        id: 'dummy_app_init',
        stageId: 'app_init',
        name: 'App Init',
        status: 'pending',
        action: async () => { await new Promise(r => setTimeout(r, 800)); }
      });
      loadingPipeline.registerTask({
        id: 'dummy_audio_prep',
        stageId: 'audio_prep',
        name: 'Audio Prep',
        status: 'pending',
        action: async () => { await new Promise(r => setTimeout(r, 1000)); }
      });
      loadingPipeline.registerTask({
        id: 'dummy_asset_prep',
        stageId: 'asset_prep',
        name: 'Asset Prep',
        status: 'pending',
        action: async () => { await new Promise(r => setTimeout(r, 1500)); }
      });
    }

    const startTime = Date.now();

    loadingPipeline.run((newProgress) => {
      setProgress(newProgress);
      setCurrentMessage(formatLoadingMessage(newProgress));
      
      if (newProgress >= 100) {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, LOADING_CONFIG.minLoadingTime - elapsedTime);
        
        setTimeout(() => {
          setStatus('completing');
        }, remainingTime);
      }
    });
  }, [status]);

  const finish = useCallback(() => {
    if (status === 'completing') {
      setStatus('ready');
    }
  }, [status]);

  const skip = useCallback(() => {
    setProgress(100);
    setCurrentMessage(formatLoadingMessage(100));
    setStatus('completing');
  }, []);

  return (
    <LoadingContext.Provider value={{ progress, status, currentMessage, start, finish, skip }}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoadingContext() {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error('useLoadingContext must be used within a LoadingProvider');
  }
  return context;
}
