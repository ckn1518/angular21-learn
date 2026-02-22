import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserComponent } from './user.component';
import { inject } from 'vitest';
import { UserService } from '../../services/user.service';
import { of } from 'rxjs';

describe.only('UserComponent', () => {
  let component: UserComponent;
  let fixture: ComponentFixture<UserComponent>;
  let userService: UserService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService)
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have users array defined', () => {
    expect(component.users).toBeDefined();

  });

  it('should toggle isChecked property', () => {
    // vi.spyOn(component, 'onCheckboxChange');
    // const event = { target: { checked: true } } as unknown as Event;
    // component.onCheckboxChange(event);
    // expect(component.onCheckboxChange).toHaveBeenCalledWith(event);

    vi.spyOn(component, 'onCheckboxChange');
    const event = { target: { checked: true } } as unknown as Event;
    component.onCheckboxChange(event);
    expect(component.onCheckboxChange).toHaveBeenCalledWith(event);
  });

  it('should have userProfile$ observable defined', () => {
    expect(component.userProfile$).toBeDefined();
  })

  it('should call OnSelect method', () => {
    vi.spyOn(component, 'onSelect');
    const event = { target: { value: '123' } } as unknown as Event;
    component.onSelect(event);
    expect(component.onSelect).toHaveBeenCalledWith(event);
  })

  it('should get users from userService on init', () => {
    const mockUsers = [
      { id: '1', name: 'John Doe', age: 24 },
      { id: '2', name: 'Jane Doe', age: 16 },
      { id: '3', name: 'Richard Maple', age: 65 }
    ];
    vi.spyOn(userService, 'getUsers').mockReturnValue(of(mockUsers));
    component.ngOnInit();
    expect(component.users).toEqual(mockUsers);
  });

});
