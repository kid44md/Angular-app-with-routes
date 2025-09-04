import { Component } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";



@Component({
    selector:'user-dashboard', 
    templateUrl:'../HtmlPages/User Pages/user-dashboard.html', 
    imports:[]

})

export class UserDashboard{
user:string; 

constructor(private route:ActivatedRoute){
   this.user = route.snapshot.params['username'];
}


}