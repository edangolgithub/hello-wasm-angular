import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/evan-wasm/pkg/evan_wasm';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-bouncing-balls-interactive',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div style="margin-bottom:10px;">
      <label>Number of Balls: {{numBalls}}</label>
      <input type="range" min="1" max="50" [(ngModel)]="numBalls" (change)="resetBalls()" />
      <label>Gravity: {{gravity}}</label>
      <input type="range" min="0" max="2000" step="50" [(ngModel)]="gravity" (change)="updateGravity()" />
      <label>Ball Radius: {{ballRadius}}</label>
      <input type="range" min="5" max="50" [(ngModel)]="ballRadius" (change)="resetBalls()" />
    </div>
    <canvas #canvas></canvas>
  `,
    styles: ['canvas { border:1px solid #000; display:block; } input { width: 150px; margin-right:10px; }']
})
export class BouncingBallsInteractiveComponent implements OnInit {
    @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
    physics!: any;

    numBalls = 20;
    gravity = 500;
    ballRadius = 20;

    ngOnInit() {
        const canvasEl = this.canvas.nativeElement;
        canvasEl.width = 800;
        canvasEl.height = 600;
        const ctx = canvasEl.getContext('2d')!;

        // Initialize physics with collisions
        this.physics = new evanModule.PhysicsCollision(canvasEl.width, canvasEl.height, this.gravity);

        this.resetBalls();

        let last = performance.now();
        const animate = (time: number) => {
            const dt = (time - last) / 1000;
            last = time;

            this.physics.update(dt);

            ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
            const positions = this.physics.get_positions();

            for (let i = 0; i < positions.length; i += 3) {
                const x = positions[i];
                const y = positions[i + 1];
                const r = positions[i + 2];

                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fillStyle = '#2196f3';
                ctx.fill();
            }

            requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
    }

    resetBalls() {
        // Clear and add new balls
        this.physics = new evanModule.PhysicsCollision(this.canvas.nativeElement.width, this.canvas.nativeElement.height, this.gravity);

        for (let i = 0; i < this.numBalls; i++) {
            this.physics.add_body(
                Math.random() * this.canvas.nativeElement.width,
                Math.random() * this.canvas.nativeElement.height / 2,
                (Math.random() - 0.5) * 300,
                0,
                this.ballRadius + Math.random() * 10,
                1
            );
        }
    }

    updateGravity() {
        this.physics.setGravity(this.gravity);
    }

}
