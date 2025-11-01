import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';
import { StudentService } from '../../../services/student.service';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-teacher-student-add',
  imports: [ReactiveFormsModule],
  templateUrl: './teacher-student-add.html',
  styleUrl: './teacher-student-add.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherStudentAdd implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private teacherService = inject(TeacherService);
  private studentService = inject(StudentService);

  protected teacherId = signal<string>('');
  protected students = signal<Student[]>([]);
  protected addStudentForm!: FormGroup;

  ngOnInit() {
    this.teacherId.set(this.route.snapshot.paramMap.get('id') || '');
    this.initForm();
    this.loadStudents();
  }

  private initForm() {
    this.addStudentForm = this.fb.group({
      studentId: ['', Validators.required]
    });
  }

  private loadStudents() {
    this.studentService.getAllStudents().subscribe({
      next: (data) => this.students.set(data),
      error: (error) => console.error('Error fetching students:', error)
    });
  }

  protected onSubmit() {
    if (this.addStudentForm.valid) {
      const studentId = this.addStudentForm.value.studentId;
      this.teacherService.attachStudentToTeacher(this.teacherId(), studentId).subscribe({
        next: () => this.router.navigate(['/teachers', this.teacherId(), 'students']),
        error: (error) => console.error('Error attaching student to teacher:', error)
      });
    }
  }

  protected onCancel() {
    this.router.navigate(['/teachers', this.teacherId(), 'students']);
  }
}
