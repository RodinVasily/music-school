import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';

@Component({
  selector: 'app-teachers',
  imports: [RouterLink],
  templateUrl: './teachers.html',
  styleUrl: './teachers.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Teachers {
  private teacherService = inject(TeacherService);
  protected teachers = this.teacherService.getTeachers();
}
