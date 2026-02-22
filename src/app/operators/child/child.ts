import { CommonModule } from '@angular/common';
import { Component, computed, effect, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  imports: [CommonModule, FormsModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  name = model();
  dataChanged = output<string>();

  onDataChange(value: string) {
    this.dataChanged.emit(value);
  }


  quantity = signal(1);
  qtyAvailable = signal([1,2,3,4,5]);

  onQuantityChange(event: number) {
    this.quantity.set(event)
  }

  computedQty = computed(() => this.quantity() * 10);

  eff = effect(() => {
    this.quantity.update((data)=> data *2)
    console.log('Quantity changed to:', this.quantity());
  });
}
