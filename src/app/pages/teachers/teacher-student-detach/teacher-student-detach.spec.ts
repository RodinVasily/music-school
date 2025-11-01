import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherStudentDetach } from './teacher-student-detach';

describe('TeacherStudentDetach', () => {
  let component: TeacherStudentDetach;
  let fixture: ComponentFixture<TeacherStudentDetach>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeacherStudentDetach]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherStudentDetach);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
