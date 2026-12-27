import { useCallback, useState } from 'react';
import { type ZoneGeographique, type HistoryStep } from '../types'
import type { ChildGeoLevel, GeoLevel } from '../types/geo';
import api from '../api/axios';

export const useFranceGeo = () => {
    const [data, setData] = useState<ZoneGeographique[]>([]);
    const [currentLevel, setCurrentLevel] = useState<GeoLevel>('REGION');
    const [history, setHistory] = useState<HistoryStep[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    const loadRegions = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await api.get<ZoneGeographique[]>('/zone/regions');
            setData(response.data);
            setCurrentLevel("REGION");
            setHistory([]);
        } catch (err) {
            console.error("Erreur lors du chargement des régions :", err);
            setError("Impossible de charger les régions.")
        } finally {
            setIsLoading(false);
        }
    }, []);

    const navigateToChildren = useCallback(
        async (code: string, name: string, nextType: ChildGeoLevel) => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await api.get<ZoneGeographique[]>(`/zone/children/${code}?expectedType=${nextType}`);
                setHistory(prev => [...prev, { data, level: currentLevel, label: name }]);
                setData(response.data);
                setCurrentLevel(nextType);
            } catch (err) {
                console.error("Erreur lors de la récupération des zones enfants : ", err);
                setError(`Impossible de charger les sous-zone de ${name}.`);
            } finally {
                setIsLoading(false);
            }

        }, [data, currentLevel]);

    const jumpToHistory = useCallback((step: HistoryStep, index: number) => {
        setData(step.data);
        setCurrentLevel(step.level as GeoLevel);
        setHistory((prev) => prev.slice(0, index));
    }, []);

    return { data, currentLevel, history, isLoading, error, loadRegions, navigateToChildren, jumpToHistory }
}