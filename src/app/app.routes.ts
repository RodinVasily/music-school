import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'teachers',
    pathMatch: 'full'
  },
  {
    path: 'teachers',
    loadComponent: () => import('./pages/teachers/teachers').then(m => m.Teachers)
  },
  {
    path: 'teachers/create',
    loadComponent: () => import('./pages/teachers/teacher-create/teacher-create').then(m => m.TeacherCreate)
  },
  {
    path: 'teachers/:id/edit',
    loadComponent: () => import('./pages/teachers/teacher-edit/teacher-edit').then(m => m.TeacherEdit)
  },
  {
    path: 'teachers/:id/delete',
    loadComponent: () => import('./pages/teachers/teacher-delete/teacher-delete').then(m => m.TeacherDelete)
  },
  {
    path: 'teachers/:id/students',
    loadComponent: () => import('./pages/teachers/teacher-students/teacher-students').then(m => m.TeacherStudents)
  },
  {
    path: 'teachers/:teacherId/students/:studentId/detach',
    loadComponent: () => import('./pages/teachers/teacher-student-detach/teacher-student-detach').then(m => m.TeacherStudentDetach)
  },
  {
    path: 'teachers/:id/students/add',
    loadComponent: () => import('./pages/teachers/teacher-student-add/teacher-student-add').then(m => m.TeacherStudentAdd)
  },
  {
    path: 'students',
    loadComponent: () => import('./pages/students/students').then(m => m.Students)
  },
  {
    path: 'students/create',
    loadComponent: () => import('./pages/students/student-create/student-create').then(m => m.StudentCreate)
  },
  {
    path: 'students/:id/edit',
    loadComponent: () => import('./pages/students/student-edit/student-edit').then(m => m.StudentEdit)
  },
  {
    path: 'students/:id/delete',
    loadComponent: () => import('./pages/students/student-delete/student-delete').then(m => m.StudentDelete)
  }
];
