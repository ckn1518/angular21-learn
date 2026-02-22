import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  userService = inject(UserService)

  ngOnInit(){
    this.userService.getAuthToken().
    subscribe((data: any) => {
      console.log('Auth Token:', data);
    });
  }
}
