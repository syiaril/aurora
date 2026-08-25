'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { TimeCapsule, CapsuleId, CreateCapsuleInput } from '../types';
import { TimeCapsuleService } from '../services/timeCapsuleService';

interface TimeCapsuleContextProps {
  /** All loaded capsules */
  capsules: TimeCapsule[];
  /** Currently selected capsule for viewing */
  activeCapsuleId: CapsuleId | null;
  /** Whether the creation form is visible */
  isCreating: boolean;
  /** Loading state for initial fetch */
  isLoading: boolean;
  /** Set the active capsule for viewing */
  setActiveCapsuleId: (id: CapsuleId | null) => void;
  /** Toggle creation mode */
  setIsCreating: (creating: boolean) => void;
  /** Create a new capsule */
  addCapsule: (input: CreateCapsuleInput) => Promise<boolean>;
  /** Mark a capsule as revealed after viewing */
  revealCapsule: (id: CapsuleId) => Promise<void>;
}

const TimeCapsuleContext = createContext<TimeCapsuleContextProps | undefined>(undefined);

export function TimeCapsuleProvider({ children }: { children: React.ReactNode }) {
  const [capsules, setCapsules] = useState<TimeCapsule[]>([]);
  const [activeCapsuleId, setActiveCapsuleId] = useState<CapsuleId | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load capsules on mount
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await TimeCapsuleService.getCapsules();
        if (!cancelled) {
          setCapsules(data);
        }
      } catch (err) {
        console.error('[TimeCapsuleProvider] Failed to load capsules:', err);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const addCapsule = useCallback(async (input: CreateCapsuleInput): Promise<boolean> => {
    const capsule = await TimeCapsuleService.createCapsule(input);
    if (capsule) {
      setCapsules((prev) => [capsule, ...prev]);
      setIsCreating(false);
      return true;
    }
    return false;
  }, []);

  const revealCapsule = useCallback(async (id: CapsuleId): Promise<void> => {
    await TimeCapsuleService.markRevealed(id);
    setCapsules((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_revealed: true } : c))
    );
  }, []);

  return (
    <TimeCapsuleContext.Provider
      value={{
        capsules,
        activeCapsuleId,
        isCreating,
        isLoading,
        setActiveCapsuleId,
        setIsCreating,
        addCapsule,
        revealCapsule,
      }}
    >
      {children}
    </TimeCapsuleContext.Provider>
  );
}

export function useTimeCapsule(): TimeCapsuleContextProps {
  const ctx = useContext(TimeCapsuleContext);
  if (!ctx) throw new Error('useTimeCapsule must be used within TimeCapsuleProvider');
  return ctx;
}
