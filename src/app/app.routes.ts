import { Routes } from '@angular/router';
//import { authGuard } from './guards/auth.guard';
//import { LoginComponent } from './pages/login/login.component';
import { CategoryComponent } from './pages/category/category.component';

export const routes: Routes = [
    { path: 'category', component: CategoryComponent },
   // { path: 'category', component: CategoryComponent, canActivate: [authGuard] },
   // { path: 'login', component: LoginComponent },
    { path: '', redirectTo: '/category', pathMatch: 'full' }
];