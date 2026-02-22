import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { interval, of } from 'rxjs';

@Component({
  selector: 'app-linked-signal',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.css',
})
export class LinkedSignal {

name:string = 'Text box Linked Signal';

  courses = [
    {code: 'Beginners', title:'Angular Beginners', defaultQuantity: 10},
    {code: 'Signals', title:'Angular Signals', defaultQuantity: 20},
    {code: 'Websockets', title:'Angular Websockets', defaultQuantity: 30}
  ]

  selectedCourse = signal<string | null>('Beginners');

  //if course change update the quantity with selected course quantity
  quantity = linkedSignal({
    source: ()=>({courseCode : this.selectedCourse}),
    computation: (source, previous) => {
      console.log('linkedSignal source: ', source.courseCode())
      console.log('previous: ', previous)
      const qty = this.courses.find(c=> c.code === source.courseCode())?.defaultQuantity;
      // return this.courses.find(c=> c.code === source.courseCode())?.defaultQuantity ?? 1
      console.log('qty: ', qty)
      return qty ?? 1
    }
  })

  selectedCoursefromList(event:any){
    console.log('course: ', event.target.value);
    this.selectedCourse.set(event.target.value)
  }

  //ex 2
  fName = signal('Ck');
  fullName = linkedSignal({
    source: ()=>({fName: this.fName}),
    computation: (source, previous) => {
      console.log('fullName source: ', source.fName())
      console.log('fullName previous: ', previous)
      return source.fName() + ' ' + 'Kumar';
    }
  })

  private destroyRef = inject(DestroyRef)
  ngOnInit() {
    interval(1000).pipe(takeUntilDestroyed(this.destroyRef)) //Performance check: remove takeUntilDestroyed if you want to see the console logs every second
    .subscribe(value => {
      console.log('Interval tick:', value);
    });
  }


}
