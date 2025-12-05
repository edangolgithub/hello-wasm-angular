import { Component, ElementRef, ViewChild } from '@angular/core';
import * as evanModule from '../../assets/evan-wasm/pkg/evan_wasm'
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-image-filter',
  imports: [FormsModule, CommonModule],
  templateUrl: './image-filter.html',
  styleUrl: './image-filter.css',
})
export class ImageFilter {
  //#region frayscale
  @ViewChild('originalCanvas') originalCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('grayCanvas') grayCanvas!: ElementRef<HTMLCanvasElement>;

  filters = [
    { label: 'Grayscale', value: 'grayscale' },
    { label: 'Sepia', value: 'sepia' },
    { label: 'Box Blur', value: 'box_blur' },
    { label: 'Gaussian Blur', value: 'gaussian_blur' },
    { label: 'Bilateral Blur', value: 'bilateral_blur' },
    { label: 'Motion Blur', value: 'motion_blur' },
    { label: 'Sobel Edge Detection', value: 'edge_sobel' },
    { label: 'Glow Effect', value: 'glow_effect' },
    { label: 'Tilt Shift', value: 'tilt_shift' },
    { label: 'Unsharp Mask', value: 'unsharp_mask' }
  ];

  selectedFilter = 'grayscale';

  private image!: HTMLImageElement;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.image = new Image();
      this.image.src = e.target.result;
      this.image.onload = () => {
        this.drawOriginal();
        this.applyFilter();
      };
    };
    reader.readAsDataURL(file);
  }

  drawOriginal() {
    const canvas = this.originalCanvas.nativeElement;
    const ctx = canvas.getContext('2d')!;
    canvas.width = this.image.width;
    canvas.height = this.image.height;
    ctx.drawImage(this.image, 0, 0);
  }

  applyFilter() {
    const canvas = this.grayCanvas.nativeElement;
    // const ctx = canvas.getContext('2d')!;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    canvas.width = this.image.width;
    canvas.height = this.image.height;

    // Get original pixels
    const originalCtx = this.originalCanvas.nativeElement.getContext('2d', { willReadFrequently: true })!;
    const imageData = originalCtx.getImageData(0, 0, canvas.width, canvas.height);

    // Call WASM based on selected filter
    const data = new Uint8Array(imageData.data.buffer); // wrap in Uint8Array

    switch (this.selectedFilter) {

      case 'grayscale':
        evanModule.grayscale(data);
        break;

      case 'sepia':
        evanModule.sepia(data);
        break;

      case 'box_blur':
        evanModule.box_blur(data, canvas.width, canvas.height, 3);
        break;

      case 'gaussian_blur':
        evanModule.gaussian_blur(data, canvas.width, canvas.height, 4);
        break;

      case 'bilateral_blur':
        evanModule.bilateral_blur(data, canvas.width, canvas.height, 4, 25.0);
        break;

      case 'edge_sobel':
        evanModule.edge_sobel(data, canvas.width, canvas.height);
        break;

      case 'motion_blur':
        evanModule.motion_blur(data, canvas.width, canvas.height, 10, 45);
        break;

      case 'tilt_shift':
        evanModule.tilt_shift(data, canvas.width, canvas.height, 15, canvas.height / 2, 100);
        break;

      case 'unsharp_mask':
        evanModule.unsharp_mask(data, canvas.width, canvas.height, 3, 1.5);
        break;

      case 'glow_effect':
        evanModule.glow_effect(data, canvas.width, canvas.height, 10, 1.2, 100);
        break;

      // Math demo functions (optional)
      case 'add':
        console.log('Add:', evanModule.add(2, 3));
        break;

      case 'subtract':
        console.log('Subtract:', evanModule.subtract(10, 4));
        break;

      case 'multiply':
        console.log('Multiply:', evanModule.multiply(5, 6));
        break;

      case 'divide':
        console.log('Divide:', evanModule.divide(20, 5));
        break;

      case 'power':
        console.log('Power:', evanModule.power(2, 8));
        break;

      default:
        console.warn('Unknown filter:', this.selectedFilter);
        break;
    }


    // Put filtered pixels back

    imageData.data.set(data);
    ctx.putImageData(imageData, 0, 0);
  }

  onFilterChange() {
    console.log('Selected filter:', this.selectedFilter);
    this.applyFilter();
  }

  downloadFiltered() {
    const canvas = this.grayCanvas.nativeElement;

    // Ask user for a filename
    let fileName = prompt('Enter file name', this.selectedFilter || 'filtered-image');
    if (!fileName) {
      fileName = this.selectedFilter || 'filtered-image';
    }

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${fileName}.png`;
    link.click();
  }

  //#endregion

}
