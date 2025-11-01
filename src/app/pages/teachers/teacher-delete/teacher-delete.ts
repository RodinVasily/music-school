import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';

@Component({
  selector: 'app-teacher-delete',
  imports: [],
  templateUrl: './teacher-delete.html',
  styleUrl: './teacher-delete.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherDelete implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private teacherService = inject(TeacherService);

  protected teacherId = signal<string>('');

  ngOnInit() {
    this.teacherId.set(this.route.snapshot.paramMap.get('id') || '');
  }

  protected onDelete() {
    this.teacherService.deleteTeacher(this.teacherId()).subscribe({
      next: () => this.router.navigate(['/teachers']),
      error: (error) => console.error('Error deleting teacher:', error)
    });
  }

  protected onCancel() {
    this.router.navigate(['/teachers']);
  }
}
