import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/evan-wasm/pkg/evan_wasm';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bouncing-balls-hundreds',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding:10px; margin-bottom:10px;">
      <label>Number of Balls: {{numBalls}}</label>
      <input type="range" min="1" [max]="maxBalls" [(ngModel)]="numBalls" (change)="resetBalls()" />

      <label>Gravity: {{gravity}}</label>
      <input type="range" min="0" max="2000" step="50" [(ngModel)]="gravity" (input)="updateGravity()" />

      <label>Ball Radius: {{ballRadius}}</label>
      <input type="range" min="2" max="30" [(ngModel)]="ballRadius" (change)="updateBallRadius()" />
    </div>
    <canvas #canvas></canvas>
  `,
  styles: ['canvas { border:1px solid #000; display:block; } input { width:150px; margin-right:10px; }']
})
export class BouncingBallsHundredsComponent implements OnInit {
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  physics!: any;
  positions: Float32Array = new Float32Array();

  numBalls = 200;
  gravity = 500;
  ballRadius = 10;
  maxBalls = 500;

  ngOnInit() {
    const canvasEl = this.canvas.nativeElement;
    canvasEl.width = 1000;
    canvasEl.height = 600;
    const ctx = canvasEl.getContext('2d')!;

    // Initialize physics
    this.physics = new evanModule.PhysicsBuffer(canvasEl.width, canvasEl.height, this.gravity);
    this.resetBalls();

    let last = performance.now();
    const animate = (time: number) => {
      const dt = (time - last) / 1000;
      last = time;

      this.physics.update(dt);

      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);

      const arr = this.physics.get_positions_array();
      for (let i = 0; i < this.numBalls; i++) {
        const x = arr[i * 3];
        const y = arr[i * 3 + 1];
        const r = arr[i * 3 + 2];

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = '#ff5722';
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }

  resetBalls() {
    // Clear existing bodies
    this.physics = new evanModule.PhysicsBuffer(this.canvas.nativeElement.width, this.canvas.nativeElement.height, this.gravity);

    for (let i = 0; i < this.numBalls; i++) {
      this.physics.add_body(
        Math.random() * this.canvas.nativeElement.width,
        Math.random() * this.canvas.nativeElement.height / 2,
        (Math.random() - 0.5) * 300, // vx
        0,                             // vy
        this.ballRadius,               // radius
        1                              // mass
      );
    }
  }

  updateGravity() {
    if (this.physics) {
      this.physics.set_gravity(this.gravity);
    }
  }

  updateBallRadius() {
    for (let i = 0; i < this.numBalls; i++) {
      this.physics.set_radius(i, this.ballRadius);
    }
  }
}
