import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject, map, combineLatest } from 'rxjs';

@Component({
  selector: 'app-basic-signal',
  imports: [AsyncPipe],
  templateUrl: './basic-signal.html',
  styleUrl: './basic-signal.css',
})
export class BasicSignal {

  //Diamond glitch problem in rxjs and how to rsolve it with rxjs and signals.

price$ = new BehaviorSubject(100);

discountedPrice$ = this.price$.pipe(
  map(price => price * 0.9)
);

tax$ = this.price$.pipe(
  map(price => price * 0.1)
);


total$ = combineLatest([this.discountedPrice$, this.tax$]).pipe(
  map(([discounted, tax]) => discounted + tax)
)
// .subscribe((res) => console.log(res));

setPrice(){
  this.price$.next(200);
}

}
