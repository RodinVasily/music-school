import { inject, Injectable, signal } from '@angular/core';
import { Student } from '../models/student.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiService = inject(ApiService);
  private students = signal<Student[]>([]);

  getStudents() {
    this.apiService.get<Student[]>('/student').subscribe({
      next: (data) => this.students.set(data),
      error: (error) => console.error('Error fetching students:', error)
    });
    return this.students.asReadonly();
  }

  createStudent(student: Omit<Student, 'id'>) {
    return this.apiService.post<Student>('/student', student);
  }

  updateStudent(id: string, student: Partial<Student>) {
    return this.apiService.patch<Student>(`/student/${id}`, student);
  }

  deleteStudent(id: string) {
    return this.apiService.delete<void>(`/student/${id}`);
  }

  getAllStudents() {
    return this.apiService.get<Student[]>('/student');
  }

  getStudentById(id: string) {
    return this.apiService.get<Student>(`/student/${id}`);
  }
}
