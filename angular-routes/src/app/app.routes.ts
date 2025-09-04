import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { HomeView } from './Components/HomeComponent';
import { FrontPageView } from './Components/Front-PageComponent';
import { LoginPageView } from './Components/loginComponent';
import { SignupPageView } from './Components/signupComponent';
import { UserPageView } from './Components/user-page.component';
import { UserDashboard } from './Components/user-dashboard.component';
import { authGuard } from './Services/authGuard';
export const routes: Routes = [
    {
        path: '', redirectTo: '/Home-page', pathMatch: 'full'
    },
    {
        path: 'Home-page',
        component: HomeView,
        children: [
            {
                path: '', component: FrontPageView
            },
            {
                path: 'login', component: LoginPageView
            },
            {
                path: 'signup', component: SignupPageView
            }
        ]
    },
    {
        path: 'Home/:username',
        component: UserPageView,
        canActivate:[authGuard],
        children: [
            {
                path:'', component: UserDashboard, 
            },
        ]
    }
   
];
