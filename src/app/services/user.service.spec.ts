import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import { AuthService } from './auth';
import { ApiService } from './api-service';
import { User1 } from '../models/user.model';
import { of } from 'rxjs';

describe('UserService', () => {
  let userservice: UserService;
  let authService: AuthService;
  let apiService: ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    userservice = TestBed.inject(UserService);
    authService = TestBed.inject(AuthService)
    apiService = TestBed.inject(ApiService)
  });

  it('should be created', () => {
    expect(userservice).toBeTruthy();
  });

  it('return users from getUsers', () => {
    const mockUsers = [
      { id: '1', name: 'John Doe', age: 24 },
    ]
    vi.spyOn(userservice, 'getUsers').mockReturnValue(of(mockUsers));
    // userservice.getUsers().of(mockUsers)
  });

  it('return auth token from getAuthToken', () => {
    const mockToken = {
      access_token: 'mocked_jwt_token'
    };
    vi.spyOn(apiService, 'post').mockReturnValue(of(mockToken));
    userservice.getAuthToken().subscribe((token) => {
      expect(token).toEqual(mockToken);
    });
  })

  it('return user1 from getUser', () => {
    const mockUsers: User1 = {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'secret123',
      role: 'user',
      avatar: 'https://example.com/avatar.jpg'
    };
    vi.spyOn(apiService, 'get').mockReturnValue(of(mockUsers));
    userservice.getUser().subscribe((user1) => {
      expect(user1).toEqual(mockUsers);
    });
  });

});
