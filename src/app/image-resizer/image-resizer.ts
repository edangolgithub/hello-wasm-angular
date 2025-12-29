import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/image-resizer/pkg/rust_image_resizer';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-image-resizer',
  templateUrl: './image-resizer.html',
  imports: [CommonModule, FormsModule],
  standalone: true,
  styleUrl: './image-resizer.css',
})
export class ImageResizer {

  @ViewChild('originalCanvas') originalCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('resizedCanvas') resizedCanvas!: ElementRef<HTMLCanvasElement>;

  private image!: HTMLImageElement;
  private originalBytes!: Uint8Array;

  resizeWidth = 300;
  resizeHeight = 200;
  resizedReady = false; // <-- NEW FLAG

  constructor(private cdr: ChangeDetectorRef) { }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    // Read raw bytes for WASM
    reader.onload = async (e: any) => {
      this.originalBytes = new Uint8Array(e.target.result);

      // Also load image for preview
      const imgReader = new FileReader();
      imgReader.onload = (ev: any) => {
        this.image = new Image();
        this.image.src = ev.target.result;
        this.image.onload = () => {
          this.drawOriginal();
        };
      };
      imgReader.readAsDataURL(file);
    };

    reader.readAsArrayBuffer(file);
  }

  drawOriginal() {
    const canvas = this.originalCanvas.nativeElement;
    const ctx = canvas.getContext('2d')!;
    canvas.width = this.image.width;
    canvas.height = this.image.height;
    ctx.drawImage(this.image, 0, 0);
  }

  resizeImage() {
    if (!this.originalBytes) return;

    try {
      const resizedBytes = evanModule.resize_image(
        this.originalBytes,
        this.resizeWidth,
        this.resizeHeight
      );
      console.log(this.resizedReady);
      // 🔑 Force a REAL ArrayBuffer (no SharedArrayBuffer possible)
      const safeBytes = Uint8Array.from(resizedBytes);

      const blob = new Blob([safeBytes], { type: 'image/png' });
      const url = URL.createObjectURL(blob);


      const img = new Image();
      img.onload = () => {
        const canvas = this.resizedCanvas.nativeElement;
        const ctx = canvas.getContext('2d')!;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        this.resizedReady = true; // <-- Set flag when resize is done
        console.log(this.resizedReady);
        this.cdr.detectChanges(); // tell Angular to update template
      };
      img.src = url;

    } catch (err) {
      console.error('Resize failed:', err);
      alert('Image resize failed');
    }
  }

  downloadResized() {
    const canvas = this.resizedCanvas.nativeElement;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'resized-image.png';
    link.click();
  }
  get resizedCanvasWidth(): number {
    return this.resizedCanvas?.nativeElement?.width ?? 0;
  }

}
