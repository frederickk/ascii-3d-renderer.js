import { Vector3, Vector4 } from './math';
export declare class Camera {
    position: Vector3;
    target: Vector3;
    vector: Vector3;
    constructor();
    transform(v: Vector4): Vector4;
}
