import { Polygon, Vector3, Vector4 } from './math';
export declare class Object {
    mesh: Polygon[];
    position: Vector3;
    rotate: Vector3;
    scale: Vector3;
    constructor();
    loadFromFile(file: File): Promise<void>;
    loadFromString(string: string): Promise<void>;
    render(): void;
    update(): void;
    transform(v: Vector4): Vector4;
    setTranslate(v: Vector3): void;
    setScale(v: Vector3): void;
    setRotateX(angle: number): void;
    setRotateY(angle: number): void;
    setRotateZ(angle: number): void;
}
