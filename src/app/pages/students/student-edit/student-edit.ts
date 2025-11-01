import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-student-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './student-edit.html',
  styleUrl: './student-edit.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StudentEdit implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  protected studentForm!: FormGroup;
  protected studentId = signal<string>('');
  protected student = signal<Student | null>(null);

  ngOnInit() {
    this.studentId.set(this.route.snapshot.paramMap.get('id') || '');
    this.initForm();
    this.loadStudent();
  }

  private initForm() {
    this.studentForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      instrument: ['', Validators.required],
      isActiveSubscription: [false]
    });
  }

  private loadStudent() {
    this.studentService.getStudentById(this.studentId()).subscribe({
      next: (student) => {
        this.student.set(student);
        this.studentForm.patchValue({
          firstName: student.user.firstName,
          lastName: student.user.lastName,
          instrument: student.instrument,
          isActiveSubscription: student.isActiveSubscription
        });
      },
      error: (error) => console.error('Error loading student:', error)
    });
  }

  protected onSubmit() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      this.studentService.updateStudent(this.studentId(), {
        user: {
          firstName: formValue.firstName,
          lastName: formValue.lastName
        },
        instrument: formValue.instrument,
        isActiveSubscription: formValue.isActiveSubscription
      }).subscribe({
        next: () => this.router.navigate(['/students']),
        error: (error) => console.error('Error updating student:', error)
      });
    }
  }

  protected onCancel() {
    this.router.navigate(['/students']);
  }
}
