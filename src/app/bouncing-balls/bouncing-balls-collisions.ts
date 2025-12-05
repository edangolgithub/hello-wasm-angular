import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/evan-wasm/pkg/evan_wasm';

@Component({
  selector: 'app-bouncing-balls-collisions',
  template: `<canvas #canvas></canvas>`,
  styles: ['canvas { border:1px solid #000; display:block; }']
})
export class BouncingBallsCollisionsComponent implements OnInit {
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  physics!: any;

  ngOnInit() {
    const canvasEl = this.canvas.nativeElement;
    canvasEl.width = 800;
    canvasEl.height = 600;
    const ctx = canvasEl.getContext('2d')!;

    // Initialize physics with collisions
    this.physics = new evanModule.PhysicsCollision(canvasEl.width, canvasEl.height, 500.0);

    // Add balls
    for (let i = 0; i < 15; i++) {
      this.physics.add_body(
        Math.random() * canvasEl.width,
        Math.random() * canvasEl.height / 2,
        (Math.random() - 0.5) * 300,
        0,
        15 + Math.random() * 20,
        1
      );
    }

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
        ctx.fillStyle = '#4caf50';
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }
}
