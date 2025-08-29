import { Routes } from '@angular/router';
import { HomeView } from './Components/HomeComponent';
import { FrontPageView } from './Components/Front-PageComponent';
import { LoginPageView } from './Components/loginComponent';
import { SignupPageView } from './Components/signupComponent';
export const routes: Routes = [
    {
        path: '', redirectTo: '/Home', pathMatch: 'full'
    },
    {
        path: 'Home',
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
   
];
