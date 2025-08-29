import { Component } from "@angular/core";
import { databaseService } from "../Services/databaseService";

@Component({
 templateUrl:'../HtmlPages/rootPages/login-page.html',
})

export class LoginPageView{


userService:databaseService;
constructor(private dbService: databaseService){
    this.userService = dbService;
}

login(event:Event):void{
event.preventDefault();
console.log(this.userService.loginUser("macy12", "123"));
}

}