import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';

@Component({
  selector: 'app-teacher-create',
  imports: [ReactiveFormsModule],
  templateUrl: './teacher-create.html',
  styleUrl: './teacher-create.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherCreate implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private teacherService = inject(TeacherService);

  protected teacherForm!: FormGroup;

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.teacherForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      password: ['', Validators.required],
      instrument: ['', Validators.required],
      yearsOfExperience: ['', Validators.required],
      intro: ['', Validators.required]
    });
  }

  protected onSubmit() {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      this.teacherService.createTeacher({
        user: {
          firstName: formValue.firstName,
          lastName: formValue.lastName,
          password: formValue.password,
        },
        instrument: formValue.instrument,
        yearsOfExperience: Number(formValue.yearsOfExperience),
        intro: formValue.intro
      }).subscribe({
        next: () => this.router.navigate(['/teachers']),
        error: (error) => console.error('Error creating teacher:', error)
      });
    }
  }

  protected onCancel() {
    this.router.navigate(['/teachers']);
  }
}
