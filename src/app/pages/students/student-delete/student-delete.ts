import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-student-delete',
  imports: [],
  templateUrl: './student-delete.html',
  styleUrl: './student-delete.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StudentDelete implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  protected studentId = signal<string>('');

  ngOnInit() {
    this.studentId.set(this.route.snapshot.paramMap.get('id') || '');
  }

  protected onDelete() {
    this.studentService.deleteStudent(this.studentId()).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (error) => console.error('Error deleting student:', error)
    });
  }

  protected onCancel() {
    this.router.navigate(['/students']);
  }
}
