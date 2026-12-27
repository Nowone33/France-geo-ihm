import { MapContainer, } from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useState } from "react";
import type ZoneGeographique from '../types/geo';
import { useFranceGeo } from "../hooks/useFranceGeo";
import { ArianeFil, ZoneModal, MapLayer } from "../component";
import styles from './FranceMap.module.css';

const FRANCE_BOUNDS: [[number, number], [number, number]] = [
    [40.0, -7.0],
    [52.5, 12.0],
];

const FranceMap = () => {
    const { data, currentLevel, history, isLoading, error, loadRegions, navigateToChildren, jumpToHistory } = useFranceGeo();
    const [selectedZone, setSelectedZone] = useState<ZoneGeographique | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>('');

    // premier chargement
    useEffect(() => {
        loadRegions();
    }, [loadRegions]);


    const filteredZones = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) return data;
        return data.filter(
            (zone) =>
                zone.nom.toLowerCase().includes(query) ||
                zone.code.toLowerCase().includes(query)
        );
    }, [data, searchTerm]);


    return (
        <div className={styles.pageWrapper}>
            <main className={styles.mainContent}>
                <div className={styles.toolbar}>
                    <ArianeFil
                        history={history}
                        currentLevel={currentLevel}
                        onJump={jumpToHistory}
                        onReset={loadRegions}
                    />
                </div>
                <label className={styles.searchLabel}>
                    <span className={styles.srOnly}>Filtrer les zones affichées</span>
                    <input
                        type="search"
                        placeholder="Filtrer par nom ou code..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </label>
                {isLoading && <p role="status">Chargement de la carte...</p>}
                {error && (
                    <div role="alert" className={styles.errorBanner}>
                        <span>{error}</span>
                        <button type="button" onClick={loadRegions}>Réessayer</button>
                    </div>
                )}

                <div className={styles.mapCard}>
                    <MapContainer
                        center={[46.6, 1.8]} // Centre de la France
                        zoom={6}
                        minZoom={4}
                        maxBounds={FRANCE_BOUNDS}
                        maxBoundsViscosity={0.8}
                        className={styles.leafletContainer}
                    >
                        <MapLayer
                            data={filteredZones}
                            level={currentLevel}
                            onZoneClick={navigateToChildren}
                            onSelectCommune={setSelectedZone}
                        />

                    </MapContainer>
                </div>

                {selectedZone &&
                    <ZoneModal zone={selectedZone} onClose={() => setSelectedZone(null)} />}
            </main>
        </div>
    );
};

export default FranceMap;