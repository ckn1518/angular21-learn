import { inject, Injectable, signal } from '@angular/core';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  users = signal<any>(undefined)


}
