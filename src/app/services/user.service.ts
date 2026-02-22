import { inject, Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { User } from '../operators/operators';
import { AuthService } from './auth';
import { HttpHeaders } from '@angular/common/http';
import { ApiService } from './api-service';
import { User1 } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
private users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      age: 24
    },
    {
      id: '2',
      name: 'Jane Doe',
      age: 16
    },
    {
      id: '3',
      name: 'Richard Maple',
      age: 65
    }
  ];

  public getUsers(): Observable<User[]> {
    return of(this.users);
  }

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json',
      // 'Authorization': 'Bearer YOUR_JWT_TOKEN' // For protected endpoints
    })
  };

  authService = inject(AuthService)
  apiService = inject(ApiService)

  getAuthToken(): Observable<Login> {
    return this.apiService.post<Login>('https://api.escuelajs.co/api/v1/auth/login', {
      "email": "john@mail.com",
      "password": "changeme"
    }, this.httpOptions).pipe(tap(data => {
      localStorage.setItem('accessToken', data?.access_token)
    }))
  }

  // getUser():Observable<User1> {
    // return
  getUser():Observable<User1> {
    // this.apiService.postReq<User1>('https://api.escuelajs.co/api/v1/auth/profile', {})
    return this.apiService.get<User1>('https://api.escuelajs.co/api/v1/auth/profile')
  }

}

export interface Login {
  access_token: string;
  refresh_token: string
}


