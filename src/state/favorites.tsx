import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Storage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'favorites:v1';
const INITIAL_FAVORITES = ['torres-del-paine', 'kioto'];

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export const FavoritesProvider = ({children}: {children: React.ReactNode}) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(INITIAL_FAVORITES);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    Storage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          setFavoriteIds(JSON.parse(stored));
        }
      })
      .catch(() => undefined)
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) {
      Storage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds)).catch(
        () => undefined,
      );
    }
  }, [favoriteIds, hydrated]);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [id, ...ids],
    );
  }, []);

  const value = useMemo(
    () => ({
      favoriteIds,
      isFavorite: (id: string) => favoriteIds.includes(id),
      toggleFavorite,
    }),
    [favoriteIds, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return context;
};
