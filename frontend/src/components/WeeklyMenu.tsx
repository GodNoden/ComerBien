import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWeeklyMenu } from '@/hooks/useWeeklyMenu';
import { useAuth } from '@/contexts/AuthContext';
import { DayOfWeek, MealType, RecipeResponse } from '@/types';
import { Plus, Trash2, Calendar, Utensils } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const WeeklyMenu = () => {
    const { toast } = useToast();
    const { isLoggedIn } = useAuth();
    const { currentMenu, loading, error, removeRecipeFromMenu, refetch } = useWeeklyMenu();

    // Mapeo de días a español
    const getDaySpanish = (day: DayOfWeek): string => {
        const daysMap = {
            [DayOfWeek.LUNES]: 'Lunes',
            [DayOfWeek.MARTES]: 'Martes',
            [DayOfWeek.MIERCOLES]: 'Miércoles',
            [DayOfWeek.JUEVES]: 'Jueves',
            [DayOfWeek.VIERNES]: 'Viernes',
            [DayOfWeek.SABADO]: 'Sábado',
            [DayOfWeek.DOMINGO]: 'Domingo',
        };
        return daysMap[day];
    };

    // Mapeo de tipos de comida a español
    const getMealSpanish = (meal: MealType): string => {
        const mealsMap = {
            [MealType.DESAYUNO]: 'Desayuno',
            [MealType.COMIDA]: 'Comida',
            [MealType.CENA]: 'Cena',
            [MealType.SNACK]: 'Snack',
        };
        return mealsMap[meal];
    };

    const handleRemoveRecipe = async (day: DayOfWeek, mealType: MealType) => {
        const success = await removeRecipeFromMenu(day, mealType);
        if (success) {
            toast({
                title: "Receta eliminada",
                description: "La receta se ha eliminado del menú semanal",
            });
        } else {
            toast({
                title: "Error",
                description: "No se pudo eliminar la receta del menú",
                variant: "destructive",
            });
        }
    };

    const getRecipeInSlot = (day: DayOfWeek, mealType: MealType): RecipeResponse | null => {
        if (!currentMenu?.dayMeals) return null;

        const dayMeals = currentMenu.dayMeals[day];
        if (!dayMeals) return null;

        const meals = dayMeals[mealType];
        return meals && meals.length > 0 ? meals[0] : null;
    };

    if (!isLoggedIn) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <Calendar className="h-16 w-16 text-gray-300 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">
                            Inicia sesión para ver tu menú semanal
                        </h3>
                        <p className="text-gray-500 text-center mb-4">
                            Accede a tu cuenta para planificar tus comidas de la semana
                        </p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="flex justify-center items-center py-12">
                        <div className="text-lg text-gray-600">Cargando menú semanal...</div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
                <Card>
                    <CardContent className="text-center py-12">
                        <div className="text-red-600 mb-4">Error: {error}</div>
                        <Button onClick={refetch} variant="outline">
                            Reintentar
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const daysOfWeek: DayOfWeek[] = [
        DayOfWeek.LUNES,
        DayOfWeek.MARTES,
        DayOfWeek.MIERCOLES,
        DayOfWeek.JUEVES,
        DayOfWeek.VIERNES,
        DayOfWeek.SABADO,
        DayOfWeek.DOMINGO,
    ];

    const mealTypes: MealType[] = [
        MealType.DESAYUNO,
        MealType.COMIDA,
        MealType.CENA,
        MealType.SNACK,
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Menú Semanal</h1>
                    <p className="text-gray-600">
                        Planifica tus comidas para la semana actual
                        {currentMenu?.weekStartDate && (
                            <Badge variant="secondary" className="ml-2">
                                Semana del {new Date(currentMenu.weekStartDate).toLocaleDateString('es-ES')}
                            </Badge>
                        )}
                    </p>
                </div>
                <Button onClick={refetch} variant="outline">
                    Actualizar
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
                {daysOfWeek.map((day) => (
                    <Card key={day} className="flex flex-col">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold text-center">
                                {getDaySpanish(day)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow space-y-3">
                            {mealTypes.map((mealType) => {
                                const recipe = getRecipeInSlot(day, mealType);

                                return (
                                    <div
                                        key={mealType}
                                        className={`p-3 rounded-lg border ${recipe ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <Utensils className="h-4 w-4 text-gray-500" />
                                                <span className="text-sm font-medium text-gray-700">
                                                    {getMealSpanish(mealType)}
                                                </span>
                                            </div>
                                            {recipe && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleRemoveRecipe(day, mealType)}
                                                    className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                                                >
                                                    <Trash2 className="h-3 w-3" />
                                                </Button>
                                            )}
                                        </div>

                                        {recipe ? (
                                            <div className="space-y-2">
                                                <div className="text-sm font-medium text-gray-900 line-clamp-2">
                                                    {recipe.title}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                                    <span>{recipe.time}</span>
                                                    <span>•</span>
                                                    <span>{recipe.calories} cal</span>
                                                </div>
                                                {recipe.tags.length > 0 && (
                                                    <div className="flex flex-wrap gap-1">
                                                        {recipe.tags.slice(0, 2).map((tag) => (
                                                            <Badge key={tag} variant="outline" className="text-xs">
                                                                {tag}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="text-sm text-gray-500 text-center py-2">
                                                <Plus className="h-4 w-4 mx-auto mb-1" />
                                                Sin planificar
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {!currentMenu?.dayMeals && (
                <Card className="mt-8">
                    <CardContent className="text-center py-12">
                        <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">
                            Tu menú semanal está vacío
                        </h3>
                        <p className="text-gray-500 mb-4">
                            Agrega recetas a tu menú semanal para planificar tus comidas
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default WeeklyMenu;