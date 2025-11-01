import { inject, Injectable, signal } from '@angular/core';
import { Teacher } from '../models/teacher.model';
import { Student } from '../models/student.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  private apiService = inject(ApiService);
  private teachers = signal<Teacher[]>([]);

  getTeachers() {
    this.apiService.get<Teacher[]>('/teacher').subscribe({
      next: (data) => this.teachers.set(data),
      error: (error) => console.error('Error fetching teachers:', error)
    });
    return this.teachers.asReadonly();
  }

  createTeacher(teacher: Omit<Teacher, 'id'>) {
    return this.apiService.post<Teacher>('/teacher', teacher);
  }

  updateTeacher(id: string, teacher: Partial<Teacher>) {
    return this.apiService.patch<Teacher>(`/teacher/${id}`, teacher);
  }

  deleteTeacher(id: string) {
    return this.apiService.delete<void>(`/teacher/${id}`);
  }

  getStudentsByTeacherId(teacherId: string) {
    return this.apiService.get<Student[]>(`/teacher/${teacherId}/students`);
  }

  detachStudentFromTeacher(teacherId: string, studentId: string) {
    return this.apiService.delete<void>(`/student-to-teacher/${teacherId}/${studentId}`);
  }

  attachStudentToTeacher(teacherId: string, studentId: string) {
    return this.apiService.post<void>('/student-to-teacher', { teacherId, studentId });
  }

  getTeacherById(id: string) {
    return this.apiService.get<Teacher>(`/teacher/${id}`);
  }
}
