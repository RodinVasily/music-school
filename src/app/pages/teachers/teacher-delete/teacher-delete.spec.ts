import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherDelete } from './teacher-delete';

describe('TeacherDelete', () => {
  let component: TeacherDelete;
  let fixture: ComponentFixture<TeacherDelete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherDelete]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherDelete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
