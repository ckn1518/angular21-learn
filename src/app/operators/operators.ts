import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { concat, concatMap, delay, exhaustMap, filter, forkJoin, from, map, mergeMap, Observable, of, switchMap, take, withLatestFrom } from 'rxjs';
import { Child } from './child/child';

@Component({
  selector: 'app-operators',
  standalone: true,
  imports: [CommonModule, Child],
  templateUrl: './operators.html',
  styleUrl: './operators.css'
})
export class OperatorsComponent {
  childData = signal<string>('');
  isVisible: boolean = true;


  operators = [
    { name: 'map', description: 'Transforms each value using a projection function' },
    // { name: 'filter', description: 'Filters values based on a predicate function' },
    // { name: 'mergeMap', description: 'Maps each value to an observable and merges results' },
    // { name: 'switchMap', description: 'Maps each value to an observable and switches to it' },
    // { name: 'concatMap', description: 'Maps each value to an observable and concatenates results' },
    // { name: 'debounceTime', description: 'Delays emission by specified duration' },
    // { name: 'distinctUntilChanged', description: 'Emits only distinct values' },
    // { name: 'take', description: 'Emits only the first n values' },
    // { name: 'catchError', description: 'Handles errors in the observable sequence' }
  ];

  users$ = of<users[]>([
    { id: 1, name: 'CK', email: ''},
    { id: 2, name: 'Bob', email: ''},
    { id: 3, name: 'CK', email: ''}
  ]);

  // concatObservable$ = this.users$.pipe(concat(()=> of<users[]>([
  //   { id: 4, name: 'David', email: ''},
  //   { id: 5, name: 'Eve', email: ''}
  // ])));


  // filteredUsers$ = this.users$.pipe(filter((user: users) => user.id % 2 === 1));

  // filteredItem$ = of(1,2,3,4).pipe(filter((item: number) => item % 2 === 0));


  onChildDataChanged(value: string) { alert('herr');
    this.childData.set(value);
  }

    foo$ = from([1, 2, 3, 4, 5]).pipe(
      map(value => value * 10),
      filter(value => value % 2 === 0)
    ).subscribe((res) => {
      console.log({res})
    });

    // mergeMap example: transforms each value to an observable and merges results
    mergMapExample$ = from([1, 2, 3]).pipe(
      mergeMap((x) => of(x).pipe(delay(1000)))
    );

    // More practical mergeMap example
    ids$ = from([1, 2, 3, 4, 5]);

    getUsersFromIds$ = this.ids$.pipe(
      concatMap((id) =>
        of({ id, name: `User ${id}`, email: `user${id}@example.com` }).pipe(delay(0))
      )
    )
    .subscribe((res)=> console.log(res));

    forkJoin$ = forkJoin({
      users: of(['Alice', 'Bob', 'Charlie']).pipe(delay(1000)),
      orders: of([101, 102, 103]).pipe(delay(1500)),
      products: of(['Laptop', 'Phone', 'Tablet']).pipe(delay(2000))
    }).subscribe((res) => console.log('forkJoin result:', res));

    // getUserFromIds$ = this.ids$.pipe(
    //   exhaustMap((ids)=> {
    //     // console.log('ids:', ids);
    //     return of({ id: ids, name: `User ${ids}`, email: `user${ids}@example.com` });
    //   })
    // ).subscribe((res)=> console.log(res));



}

interface users {
  id: number;
  name: string;
  email: string;
}

export type User = {
  id: string;
  name: string;
  age: number;
}
