import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { TestComponent } from './test/test.component';
import { LeaveFormComponent } from './leave/leave-form.component';
import { ClockinComponent } from './clockin/clockin.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // 默認重定向到登入頁
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'test', component: TestComponent },
  { path: 'leave', component: LeaveFormComponent },
  { path: 'ckockin', component: ClockinComponent },



  { path: '**', redirectTo: '/login' } // 處理無效路徑
];


