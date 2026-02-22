import { Component, inject, Input } from '@angular/core';
import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import { User } from '../../models/user.model';
import { UserDetailsService } from '../../services/userdetails.service';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, AsyncPipe, JsonPipe, ScrollingModule],
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.css']
})
export class UserDetailComponent {
  @Input() user: User | null = null;

  userDetailService = inject(UserDetailsService);
  constructor() {
    this.userDetailService.fetchSearchResult('test');
  }

  trackById(index: number, item: any) {
    return item.id;
  }



}
