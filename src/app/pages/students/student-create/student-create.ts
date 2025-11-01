import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-student-create',
  imports: [ReactiveFormsModule],
  templateUrl: './student-create.html',
  styleUrl: './student-create.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StudentCreate implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private studentService = inject(StudentService);

  protected studentForm!: FormGroup;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.studentForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      password: ['', Validators.required],
      instrument: ['', Validators.required],
      isActiveSubscription: [false]
    });
  }

  protected onSubmit() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      this.studentService.createStudent({
        user: {
          firstName: formValue.firstName,
          lastName: formValue.lastName,
          password: formValue.password,
        },
        instrument: formValue.instrument,
        isActiveSubscription: formValue.isActiveSubscription
      }).subscribe({
        next: () => this.router.navigate(['/students']),
        error: (error) => console.error('Error creating student:', error)
      });
    }
  }

  protected onCancel() {
    this.router.navigate(['/students']);
  }
}
