import { Component } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms"
import { databaseService } from "../Services/databaseService";
import { Router } from "@angular/router";

@Component({
    selector:'signup', 
    imports:[ReactiveFormsModule], 
    templateUrl:'../HtmlPages/rootPages/signup-page.html', 
    styleUrl:'../Styles/signuppage.scss'

})

export class SignupPageView{

createUserForm = new FormGroup({
    username: new FormControl("", [Validators.required]), 
    password: new FormControl("", [Validators.required])
});   

userError = false;
userExist = "";
passError = false;
userService:databaseService;



constructor(private dbService: databaseService, private route:Router){
this.userService = this.dbService;



    
}





get username(){
    return this.createUserForm.get('username');
}

get password(){
    return this.createUserForm.get('password');
}

handleSignUp(event:Event):void {
    event.preventDefault();
    this.userError = false;
    this.passError = false;
    this.userExist = "";
   console.log(this.createUserForm.get('password'));
   if(this.createUserForm.value.username == ""){
    this.userError = true;
    return;
   }else if(this.createUserForm.value.password == ""){
    this.passError = true;
    return;
   }
   let doesUserExist =  this.checkingForExistingUser(this.createUserForm.get('username')?.value!);
   if(doesUserExist){
    this.userExist = "Exist";
    return;
   }else{
    this.createNewUser(this.createUserForm.get('username')?.value!, this.createUserForm.get('password')?.value!)
    
    
      
}
}

checkingForExistingUser(name:string):boolean{
return this.userService.checkForUser(name);
}

createNewUser(name:string, password:string){
    this.userService.addUser(name, password);
    this.route.navigate([`/Home/${name}`]); 
}

}