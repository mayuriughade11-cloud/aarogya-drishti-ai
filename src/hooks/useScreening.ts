import { useCallback } from 'react';
import type { ScreeningCase, ScreeningResult, SymptomAnswers } from '../types/health';
import { useLocalStorage } from './useLocalStorage';
import { createId } from '../utils/ids';

export type ImageQualityState = { valid: boolean; message: string; fileName?: string };

const initialWorkflow = {
  currentCase: null as ScreeningCase | null,
};

export function useScreening() {
  const [workflow, setWorkflow] = useLocalStorage('aarogya-screening-workflow', initialWorkflow);

  const startCase = useCallback(
    (patient: ScreeningCase['patient'], imageDataUrl: string, imageQuality: ImageQualityState, symptoms: SymptomAnswers, result: ScreeningResult) => {
      const newCase: ScreeningCase = {
        id: createId('case'),
        patient,
        imageDataUrl,
        imageQuality,
        symptoms,
        result,
        createdAt: new Date().toISOString(),
      };
      setWorkflow({ currentCase: newCase });
      // Also write immediately to localStorage to avoid a race where other
      // components read before the hook's effect persists the state.
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem('aarogya-screening-workflow', JSON.stringify({ currentCase: newCase }));
        }
      } catch (e) {
        // ignore write errors
      }
      return newCase;
    },
    [setWorkflow],
  );

  const updateCase = useCallback((updated: ScreeningCase) => {
    setWorkflow({ currentCase: updated });
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('aarogya-screening-workflow', JSON.stringify({ currentCase: updated }));
      }
    } catch (e) {}
  }, [setWorkflow]);

  const clearCase = useCallback(() => setWorkflow({ currentCase: null }), [setWorkflow]);

  return { workflow, startCase, updateCase, clearCase };
}
