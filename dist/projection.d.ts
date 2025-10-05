import { Vector4 } from './math';
export declare class Projection {
    fov: number;
    aspect: number;
    near: number;
    far: number;
    constructor(fov: number, aspect: number, near: number, far: number);
    transform(v: Vector4): Vector4;
}
