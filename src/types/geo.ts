/**
 * Niveaux géographiques autorisés dans la hiérarchie France Geo.
 * Remplace les `string` libres ou `any` pour éviter les fautes de frappe.
 */
export type GeoLevel = 'REGION' | 'DEPARTEMENT' | 'COMMUNE';


/**
 * Seuls DEPARTEMENT et COMMUNE peuvent être demandés comme enfants d'une zone.
 * Exclude<Union, Membre> est un utility type natif de TypeScript.
 */
export type ChildGeoLevel = Exclude<GeoLevel, 'REGION'>;


export default interface ZoneGeographique {
    id?: string;
    code: string;
    nom: string;
    type: GeoLevel;
    parentCode?: string;
    population?: number;
    geometrie: {
        type: string;
        coordinates: any;
    };
    centre?: {
        type: string;
        coordinates: [number, number];
    };
}

