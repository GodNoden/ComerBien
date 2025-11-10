// frontend/src/hooks/useRecommendations.ts
import { useState, useEffect } from 'react';
import { Recipe } from '@/types';
import { recommendationService } from '@/services/recommendationService';
import { useAuth } from '@/contexts/AuthContext';

export const useRecommendations = () => {
    const [recommendations, setRecommendations] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { token, isLoggedIn } = useAuth();

    const loadPersonalizedRecommendations = async (limit: number = 10) => {
        if (!isLoggedIn || !token) {
            setRecommendations([]);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const recipes = await recommendationService.getPersonalizedRecommendations(token, limit);
            setRecommendations(recipes);
            console.log('✅ Recommendations loaded:', recipes.length, 'recipes');
        } catch (err: any) {
            setError(err.message || 'Error loading recommendations');
            console.error('Error loading recommendations:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPersonalizedRecommendations();

        // ✅ NUEVO: Escuchar evento de actualización de preferencias
        const handlePreferencesUpdated = () => {
            console.log('🔄 Preferences updated, reloading recommendations...');
            loadPersonalizedRecommendations();
        };

        window.addEventListener('preferencesUpdated', handlePreferencesUpdated);

        return () => {
            window.removeEventListener('preferencesUpdated', handlePreferencesUpdated);
        };
    }, [isLoggedIn, token]);

    return {
        recommendations,
        loading,
        error,
        refetch: loadPersonalizedRecommendations
    };
};