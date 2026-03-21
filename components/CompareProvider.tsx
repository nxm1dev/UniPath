"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const STORAGE_KEY = "unipath-compare";

type CompareContextValue = {
  comparedIds: string[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  isCompared: (id: string) => boolean;
};

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as string[];
        setComparedIds(parsed.slice(0, 3));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comparedIds));
  }, [comparedIds]);

  const value = useMemo<CompareContextValue>(
    () => ({
      comparedIds,
      addToCompare: (id) => {
        setComparedIds((current) => {
          if (current.includes(id)) return current;
          return [...current, id].slice(-3);
        });
      },
      removeFromCompare: (id) => {
        setComparedIds((current) => current.filter((item) => item !== id));
      },
      toggleCompare: (id) => {
        setComparedIds((current) => {
          if (current.includes(id)) {
            return current.filter((item) => item !== id);
          }

          return [...current, id].slice(-3);
        });
      },
      clearCompare: () => setComparedIds([]),
      isCompared: (id) => comparedIds.includes(id)
    }),
    [comparedIds]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);

  if (!context) {
    throw new Error("useCompare phai duoc dung trong CompareProvider");
  }

  return context;
}
