import { Polygon } from './math';
export declare class Loader {
    static loadFromFile(file: File): Promise<Polygon[]>;
    static loadFromString(string: string): Polygon[];
    private static parseOBJ;
}
