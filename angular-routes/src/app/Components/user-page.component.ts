import { Component } from "@angular/core";
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from "@angular/router";

@Component({
    selector:'user-page', 
    templateUrl:'../HtmlPages/User Pages/user-page.html', 
    imports:[RouterOutlet, RouterLink], 
    styleUrl:'../Styles/user-page.scss'
})

export class UserPageView{
    usernameParam:string; 
    constructor(private route:Router, private activeRoute: ActivatedRoute){
        this.usernameParam = activeRoute.snapshot.params['username'];
    }
    logout(event: Event): void {
        event.preventDefault();
        let logoutToken = localStorage.getItem(this.usernameParam);
        if (logoutToken == null) {
            this.route.navigate(['/Home-page']);
            return;
        }
        let modifytoken = JSON.parse(logoutToken);
        modifytoken.loggedIn = false;
        localStorage.setItem(this.usernameParam, JSON.stringify(modifytoken));
        this.route.navigate(['/Home-page']);
        return;
    }

}