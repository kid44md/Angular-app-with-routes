import { Component, inject } from "@angular/core";
import { databaseService } from "../Services/databaseService";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
 templateUrl:'../HtmlPages/rootPages/login-page.html',
 styleUrl:'../Styles/loginpage.scss', 
 imports:[FormsModule]
})

export class LoginPageView{

    username = "";
    password = ""; 
    noUser = false;

userService:databaseService;

private router = inject(Router);

constructor(private dbService: databaseService){
    this.userService = dbService;
}

login(event:Event):void{
event.preventDefault();
this.noUser = false;
let ifUserExist = this.dbService.loginUser(this.username, this.password);
if(!ifUserExist){
    //show error message
    this.noUser = true;
    return; 
}
//change routes programmatically 
this.router.navigate(['Home/', this.username]);
}

}