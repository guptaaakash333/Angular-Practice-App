import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmententListComponent } from './appointmentent-list.component';

describe('AppointmententListComponent', () => {
  let component: AppointmententListComponent;
  let fixture: ComponentFixture<AppointmententListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AppointmententListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppointmententListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
