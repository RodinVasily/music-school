import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherStudentAdd } from './teacher-student-add';

describe('TeacherStudentAdd', () => {
  let component: TeacherStudentAdd;
  let fixture: ComponentFixture<TeacherStudentAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherStudentAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherStudentAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
