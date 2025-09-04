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

    private users: { username: string, password: string }[] = [
        { username: "macy", password: "123" }
    ];

    addUser(name: string, password: string): void {
        this.users.push({ username: name, password: password });
        this.loginToken(name);
    }

    checkForUser(name: string): boolean {
        let doesUserExist = this.users.find((user) => user.username == name);
        
        if (doesUserExist) {
            return true;
        }
        return false;
    }

    loginUser(name: string, password: string): boolean {
        let doesUserExist = this.users.find((user) => {
            return user.username == name && user.password == password;
        })
        if (doesUserExist != null) {
            this.loginToken(name);
            return true;
        }
        return false;
    }

    loginToken(username: string): void {

        let tokenExist = JSON.parse(localStorage.getItem(username)!);
        if (tokenExist == null) {
            //create a new token 
            let user = {
                username: username,
                loggedIn: true,
                token: 'token'
            };
            localStorage.setItem(username, JSON.stringify(user));
        } else {
            //delete the old token
            // localStorage.removeItem(username);
            //modify token
            tokenExist.loggedIn = true;
            localStorage.setItem(username, JSON.stringify(tokenExist));
        }

}


    logoutToken(username: string): void {
        let tokenExist = JSON.parse(localStorage.getItem(username)!);
        tokenExist.loggedIn = false;
        //    localStorage.removeItem(username);
        localStorage.setItem(username, JSON.stringify(tokenExist));
    }


}