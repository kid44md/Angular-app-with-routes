/* this will serve as our database that will handle all of the functions
--ADDING A NEW USER
--CHECKING FOR EXISTING USER
--SIGNING/LOGING IN USER
*/

import { Injectable } from "@angular/core";

@Injectable({
    providedIn:'root'
})

export class databaseService {

private users:{username:string, password:string}[]=[
    {username:"macy", password:"123"}
];

addUser(name:string, password:string):void{
    this.users.push({username:name, password:password});
    localStorage.setItem(name, JSON.stringify({username:name, password:password, success:"true"}));
}

checkForUser(name:string):boolean{
    let doesUserExist = this.users.find((user) => user.username == name);
    console.log(doesUserExist);
    if (doesUserExist) {
        return true;
    }
    return false;
}

loginUser(name:string, password:string):boolean{
   let doesUserExist =  this.users.find((user)=>{
        return user.username == name && user.password == password;
    })

    console.log(doesUserExist);
    if(doesUserExist != null){
        return true;
    }
    return false;
}

}