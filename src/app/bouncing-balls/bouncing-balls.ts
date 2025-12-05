import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/evan-wasm/pkg/evan_wasm'; // your wasm package

@Component({
  selector: 'app-bouncing-balls',
  template: `<canvas #canvas></canvas>`,
  styles: ['canvas { border:1px solid #000; display:block; }']
})
export class BouncingBallsComponent implements OnInit {
  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  physics!: any;

  ngOnInit() {
    const canvasEl = this.canvas.nativeElement;
    canvasEl.width = 800;
    canvasEl.height = 600;
    const ctx = canvasEl.getContext('2d')!;

    // Initialize physics
    this.physics = new evanModule.Physics(canvasEl.width, canvasEl.height, 500.0);

    // Add some balls
    for (let i = 0; i < 10; i++) {
      this.physics.add_body(
        Math.random() * canvasEl.width,
        Math.random() * canvasEl.height / 2,
        (Math.random() - 0.5) * 300,
        0,
        20 + Math.random() * 15,
        1
      );
    }

    // Animation loop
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
        ctx.fillStyle = '#ff5722';
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }
}
