import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { HomeAdmin } from './pages/home-admin/home-admin';
import { Profile } from './pages/profile/profile';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path :'', component:Login},
    {path:'register',component:Register},
    {path: 'admin', component: HomeAdmin},
    {path:'profile',component:Profile},
    {path:'home',component:Home}
];
