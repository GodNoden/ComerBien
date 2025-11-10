// components/ProfileForm.tsx
import React, { useState } from 'react';
import { recommendationService } from '@/services/recommendationService';
import { useAuth } from '@/contexts/AuthContext';
import { Recipe } from '@/types/';
import RecipeCard from './RecipeCard';

const ProfileForm = () => {
  const { user, token } = useAuth(); // Agregar token
  const [goal, setGoal] = useState('maintain');
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(1.75);
  const [recommendations, setRecommendations] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      console.error('No authentication token available');
      return;
    }

    setLoading(true);
    try {
      // Usar el método CORRECTO que existe en el servicio
      const recs = await recommendationService.getPersonalizedRecommendations(token, 6);
      setRecommendations(recs);
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Perfil y Objetivos</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block">Objetivo:</label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="lose">Bajar peso</option>
            <option value="maintain">Mantener peso</option>
            <option value="gain">Subir peso</option>
          </select>
        </div>
        <div>
          <label className="block">Peso (kg):</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block">Altura (m):</label>
          <input
            type="number"
            step="0.01"
            value={height}
            onChange={(e) => setHeight(parseFloat(e.target.value))}
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="bg-food-purple text-white p-2 rounded disabled:opacity-50"
          disabled={loading || !token}
        >
          {loading ? 'Buscando Recomendaciones...' : 'Obtener Recomendaciones'}
        </button>

        {!token && (
          <p className="text-red-500 text-sm">Inicia sesión para obtener recomendaciones</p>
        )}
      </form>

      {recommendations.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-bold mb-4">Recetas Recomendadas para Ti</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map(recipe => (
              <RecipeCard
                key={recipe.id}
                {...recipe}
                showRecommendationBadge={true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileForm;