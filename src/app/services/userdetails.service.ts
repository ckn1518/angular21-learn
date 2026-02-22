import { inject, Injectable } from '@angular/core';
import { Subscription } from '../models/subscription.model';
import { BehaviorSubject, map, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {

  private subscriptions: Subscription[] = [
    {
      id: '1',
      userId: '1',
      name: 'Mobile service',
      price: 2.2
    },
    {
      id: '2',
      userId: '1',
      name: 'Text service',
      price: 0.44
    },
    {
      id: '3',
      userId: '2',
      name: 'Mobile service',
      price: 3.1
    },
    {
      id: '1',
      userId: '3',
      name: 'Mobile service',
      price: 5
    },
    {
      id: '2',
      userId: '3',
      name: 'Text service',
      price: 66.98
    },
    {
      id: '3',
      userId: '3',
      name: 'Abroad charges',
      price: 12.4
    }
  ];

  public getSubscriptions(): Observable<Subscription[]> {
    return of(this.subscriptions);
  }

  searchResultSubject = new BehaviorSubject<any[]>([]);
  http = inject(HttpClient);
  fetchSearchResult(searcTerm:string):void {
    console.log(searcTerm)
    this.http.get('https://jsonplaceholder.typicode.com/users')
      .pipe(map((res) => res))
      .subscribe((res)=> {
        console.log(res)
        // this.searchResultSubject.next(res);
        const dummyData = Array.from({ length: 15000 }, (_, i) => ({
          id: i + 1,
          name: `User ${i + 1}`,
          email: `user${i + 1}@example.com`
        }));
        this.searchResultSubject.next(dummyData);
      })
  }

}
