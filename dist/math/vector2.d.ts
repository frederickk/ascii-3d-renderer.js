export declare class Vector2 {
    x: number;
    y: number;
    constructor(x: number, y: number);
    set(x: number, y: number): void;
    add(v: Vector2): Vector2;
    subtract(v: Vector2): Vector2;
    multiply(s: number): Vector2;
    length(): number;
    normalize(): Vector2;
}
