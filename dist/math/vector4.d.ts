import { Matrix44 } from './matrix44';
export declare class Vector4 {
    x: number;
    y: number;
    z: number;
    w: number;
    constructor(x: number, y: number, z: number, w: number);
    set(x: number, y: number, z: number, w: number): void;
    add(v: Vector4): Vector4;
    subtract(v: Vector4): Vector4;
    multiply(s: number): Vector4;
    transform(m44: Matrix44): Vector4;
}
