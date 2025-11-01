import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';

@Component({
  selector: 'app-teacher-student-detach',
  imports: [],
  templateUrl: './teacher-student-detach.html',
  styleUrl: './teacher-student-detach.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherStudentDetach implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private teacherService = inject(TeacherService);

  protected teacherId = signal<string>('');
  protected studentId = signal<string>('');

  ngOnInit() {
    this.teacherId.set(this.route.snapshot.paramMap.get('teacherId') || '');
    this.studentId.set(this.route.snapshot.paramMap.get('studentId') || '');
  }

  protected onProceed() {
    this.teacherService.detachStudentFromTeacher(this.teacherId(), this.studentId()).subscribe({
      next: () => this.router.navigate(['/teachers', this.teacherId(), 'students']),
      error: (error) => console.error('Error detaching student from teacher:', error)
    });
  }

  protected onCancel() {
    this.router.navigate(['/teachers', this.teacherId(), 'students']);
  }
}
