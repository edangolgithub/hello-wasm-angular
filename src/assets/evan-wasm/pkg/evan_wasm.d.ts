/* tslint:disable */
/* eslint-disable */

export class Body {
  private constructor();
  free(): void;
  [Symbol.dispose](): void;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  mass: number;
}

export class Physics {
  free(): void;
  [Symbol.dispose](): void;
  get_positions(): Float32Array;
  constructor(width: number, height: number, gravity: number);
  update(dt: number): void;
  add_body(x: number, y: number, vx: number, vy: number, radius: number, mass: number): void;
}

export class PhysicsBuffer {
  free(): void;
  [Symbol.dispose](): void;
  set_radius(index: number, radius: number): void;
  set_gravity(g: number): void;
  /**
   * Return a flat positions array: [x, y, radius, x, y, radius, ...]
   */
  get_positions_array(): Float32Array;
  constructor(width: number, height: number, gravity: number);
  update(dt: number): void;
  add_body(x: number, y: number, vx: number, vy: number, radius: number, mass: number): void;
}

export class PhysicsCollision {
  free(): void;
  [Symbol.dispose](): void;
  setGravity(gravity: number): void;
  get_positions(): Float32Array;
  constructor(width: number, height: number, gravity: number);
  update(dt: number): void;
  add_body(x: number, y: number, vx: number, vy: number, radius: number, mass: number): void;
}

export function add(left: number, right: number): number;

export function bilateral_blur(data: Uint8Array, width: number, height: number, radius: number, sigma_range: number): void;

export function box_blur(data: Uint8Array, width: number, height: number, radius: number): void;

export function divide(left: number, right: number): number;

export function edge_sobel(data: Uint8Array, width: number, height: number): void;

export function gaussian_blur(data: Uint8Array, width: number, height: number, radius: number): void;

export function glow_effect(data: Uint8Array, width: number, height: number, radius: number, strength: number, threshold: number): void;

export function grayscale(data: Uint8Array): void;

export function motion_blur(data: Uint8Array, width: number, height: number, length: number, angle_deg: number): void;

export function multiply(left: number, right: number): number;

export function power(base: number, exponent: number): number;

export function sepia(data: Uint8Array): void;

export function subtract(left: number, right: number): number;

export function tilt_shift(data: Uint8Array, width: number, height: number, radius: number, center_y: number, band_half: number): void;

export function unsharp_mask(data: Uint8Array, width: number, height: number, radius: number, amount: number): void;
