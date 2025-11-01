import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';
import { Teacher } from '../../../models/teacher.model';

@Component({
  selector: 'app-teacher-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './teacher-edit.html',
  styleUrl: './teacher-edit.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherEdit implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private teacherService = inject(TeacherService);

  protected teacherForm!: FormGroup;
  protected teacherId = signal<string>('');
  protected teacher = signal<Teacher | null>(null);

  ngOnInit() {
    this.teacherId.set(this.route.snapshot.paramMap.get('id') || '');
    this.initForm();
    this.loadTeacher();
  }

  private initForm() {
    this.teacherForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      instrument: ['', Validators.required],
      yearsOfExperience: ['', Validators.required],
      intro: ['', Validators.required]
    });
  }

  private loadTeacher() {
    this.teacherService.getTeacherById(this.teacherId()).subscribe({
      next: (teacher) => {
        this.teacher.set(teacher);
        this.teacherForm.patchValue({
          firstName: teacher.user.firstName,
          lastName: teacher.user.lastName,
          instrument: teacher.instrument,
          yearsOfExperience: teacher.yearsOfExperience,
          intro: teacher.intro
        });
      },
      error: (error) => console.error('Error loading teacher:', error)
    });
  }

  protected onSubmit() {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      this.teacherService.updateTeacher(this.teacherId(), {
        user: {
          firstName: formValue.firstName,
          lastName: formValue.lastName
        },
        instrument: formValue.instrument,
        yearsOfExperience: formValue.yearsOfExperience,
        intro: formValue.intro
      }).subscribe({
        next: () => this.router.navigate(['/teachers']),
        error: (error) => console.error('Error updating teacher:', error)
      });
    }
  }

  protected onCancel() {
    this.router.navigate(['/teachers']);
  }
}
