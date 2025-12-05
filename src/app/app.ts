import { Component, ElementRef, signal, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { greet } from '../assets/rust-wasm-lib/pkg/rust_wasm_lib'
import * as module from '../assets/tax-webassembly/pkg/tax_webassembly'
import * as evanModule from '../assets/evan-wasm/pkg/evan_wasm'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hello-wasm-angular');

  /**
   *
   */
  constructor() {

    console.log('test', evanModule.add(1, 2));


  }
  protected calculateTax(): void {
    const tax = module.calculate_tax(50000);
    console.log(`Tax to pay: ${tax}`);
  }

 
}
