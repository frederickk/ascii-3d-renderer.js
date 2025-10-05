import { Matrix44, Vector3, Vector4 } from './math';

export class Camera {
  position: Vector3; // Camera position
  target: Vector3; // Camera target
  vector: Vector3; // Camera up vector

  constructor() {
    this.position = new Vector3(0, 0, 0);
    this.target = new Vector3(0, 0, 1);
    this.vector = new Vector3(0, 1, 0);
  }

  transform(v: Vector4) {
    const forward = this.target.subtract(this.position).normalize();
    const newVector = forward.cross(this.vector).normalize();
    const right = newVector.cross(forward);

    // prettier-ignore
    const matrix = new Matrix44(
      right.x, right.y, right.z, 0,
      newVector.x, newVector.y, newVector.z, 0,
      forward.x, forward.y, forward.z, 0,
      this.position.x, this.position.y, this.position.z, 1
    );

    return v.transform(matrix);
  }
}
