import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { User } from '../../operators/operators';
import { Login, UserService } from '../../services/user.service';
import { BehaviorSubject, combineLatest, filter, map, Observable } from 'rxjs';
import { UserDetailsService } from '../../services/userdetails.service';
import { Subscription } from '../../models/subscription.model';
import { User1 } from '../../models/user.model';
import { UserDetailComponent } from "../user-detail/user-detail.component";

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, JsonPipe, UserDetailComponent],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  users: User[] = [];
  public userService = inject(UserService)
  // userService$ = inject(UserService)
  userDetailService = inject(UserDetailsService)
  _users$ = this.userService.getUsers();
  private selectionSubject = new BehaviorSubject<string>('');
  isChecked: boolean = false;

  onCheckboxChange(e: Event) {
    const flag = (e.target as HTMLInputElement).checked;
    const filteredUsers$ = this.userService.getUsers().pipe(
      map((users: User[]) => users.filter((user: User) => user.age > 20))
    );
    this._users$ = flag ? filteredUsers$ : this.userService.getUsers();
  }


  userProfile$ = this.userService.getUser();
  ngOnInit() {
    this._users$.subscribe((data: User[]) => {
      this.users = data;
      console.log('Users:', this.users);
    });

  }

  onSelect(e: Event) {
    const selectedUserId = (e.target as HTMLSelectElement).value;
    this.selectionSubject.next(selectedUserId);

  }

  public selectedSub$ = combineLatest([
    this.userDetailService.getSubscriptions(),
    this.selectionSubject
  ]).pipe(map(([subs, id]:[Subscription[], string ]) => subs.find(s => s.userId === id)));


  constructor() { }
}
