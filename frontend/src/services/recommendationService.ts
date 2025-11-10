// frontend/src/services/recommendationService.ts
import { Recipe } from '@/types';
import { apiClient } from './api';

export const recommendationService = {
  async getPersonalizedRecommendations(token: string, limit: number = 10): Promise<Recipe[]> {
    const response = await apiClient.get(`/recommendations/personalized?limit=${limit}`, token);
    return response;
  },

  async getBreakfastRecommendations(token: string, limit: number = 5): Promise<Recipe[]> {
    const response = await apiClient.get(`/recommendations/breakfast?limit=${limit}`, token);
    return response.data;
  },

  async getLunchRecommendations(token: string, limit: number = 5): Promise<Recipe[]> {
    const response = await apiClient.get(`/recommendations/lunch?limit=${limit}`, token);
    return response.data;
  },

  async getDinnerRecommendations(token: string, limit: number = 5): Promise<Recipe[]> {
    const response = await apiClient.get(`/recommendations/dinner?limit=${limit}`, token);
    return response.data;
  },

  async getSnackRecommendations(token: string, limit: number = 5): Promise<Recipe[]> {
    const response = await apiClient.get(`/recommendations/snack?limit=${limit}`, token);
    return response.data;
  }
};