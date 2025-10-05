export declare class Vector3 {
    x: number;
    y: number;
    z: number;
    constructor(x: number, y: number, z: number);
    static zero(): Vector3;
    set(x: number, y: number, z: number): void;
    add(v: Vector3): Vector3;
    subtract(v: Vector3): Vector3;
    multiply(s: number): Vector3;
    rotateX(angle: number): Vector3;
    rotateY(angle: number): Vector3;
    rotateZ(angle: number): Vector3;
    length(): number;
    cross(v: Vector3): Vector3;
    normalize(): Vector3;
    dot(v: Vector3): number;
}
