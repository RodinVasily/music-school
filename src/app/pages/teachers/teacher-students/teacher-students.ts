import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TeacherService } from '../../../services/teacher.service';
import { Student } from '../../../models/student.model';

@Component({
  selector: 'app-teacher-students',
  imports: [RouterLink],
  templateUrl: './teacher-students.html',
  styleUrl: './teacher-students.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TeacherStudents implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private teacherService = inject(TeacherService);

  protected teacherId = signal<string>('');
  protected students = signal<Student[]>([]);

  ngOnInit() {
    this.teacherId.set(this.route.snapshot.paramMap.get('id') || '');
    this.loadStudents();
  }

  private loadStudents() {
    this.teacherService.getStudentsByTeacherId(this.teacherId()).subscribe({
      next: (data) => this.students.set(data),
      error: (error) => console.error('Error fetching teacher students:', error)
    });
  }

  protected goBack() {
    this.router.navigate(['/teachers']);
  }
}
