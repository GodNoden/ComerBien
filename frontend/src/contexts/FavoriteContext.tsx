import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { RecipeResponse } from '@/types';
import { favoriteService } from '@/services/favoriteService';
import { useAuth } from '@/contexts/AuthContext';

interface FavoritesContextType {
    favorites: RecipeResponse[];
    favoriteIds: number[];
    loading: boolean;
    error: string | null;
    isFavorite: (recipeId: number) => boolean;
    toggleFavorite: (recipeId: number) => Promise<boolean>;
    refetch: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const useFavoritesContext = () => {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavoritesContext must be used within a FavoritesProvider');
    }
    return context;
};

export const FavoritesProvider: React.FC<{ children: React.ReactNode; }> = ({ children }) => {
    const [favorites, setFavorites] = useState<RecipeResponse[]>([]);
    const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { token, isLoggedIn } = useAuth();

    const loadFavorites = useCallback(async () => {
        if (!isLoggedIn || !token) {
            setFavorites([]);
            setFavoriteIds([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            console.log('🔄 Loading favorites from context...');

            const [favoritesData, idsData] = await Promise.all([
                favoriteService.getFavorites(token),
                favoriteService.getFavoriteIds(token)
            ]);

            setFavorites(favoritesData);
            setFavoriteIds(idsData);
            console.log('✅ Favorites loaded in context');
        } catch (err: any) {
            console.error('❌ Error loading favorites in context:', err);
            setError(err.message || 'Error loading favorites');
        } finally {
            setLoading(false);
        }
    }, [isLoggedIn, token]);

    const toggleFavorite = async (recipeId: number): Promise<boolean> => {
        if (!isLoggedIn || !token) return false;

        try {
            const isCurrentlyFavorite = favoriteIds.includes(recipeId);

            if (isCurrentlyFavorite) {
                await favoriteService.removeFromFavorites(recipeId, token);
                setFavoriteIds(prev => prev.filter(id => id !== recipeId));
            } else {
                await favoriteService.addToFavorites(recipeId, token);
                setFavoriteIds(prev => [...prev, recipeId]);
            }

            // Recargar para sincronizar
            await loadFavorites();
            return true;
        } catch (err: any) {
            console.error('❌ Error toggling favorite:', err);
            await loadFavorites();
            return false;
        }
    };

    const isFavorite = (recipeId: number): boolean => {
        return favoriteIds.includes(recipeId);
    };

    // Cargar favoritos solo una vez cuando cambie el login/token
    useEffect(() => {
        loadFavorites();
    }, [loadFavorites]);

    const value = {
        favorites,
        favoriteIds,
        loading,
        error,
        isFavorite,
        toggleFavorite,
        refetch: loadFavorites
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
};