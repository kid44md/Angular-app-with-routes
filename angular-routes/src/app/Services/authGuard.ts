import { inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from "@angular/router";




export const authGuard: CanActivateFn = (route:ActivatedRouteSnapshot, state:RouterStateSnapshot)=> {
const router = inject(Router);
let getUser = localStorage.getItem(route.params['username']);
    if (getUser == null) {
        const urlTree: UrlTree = router.parseUrl('Home-page/login');
        return urlTree;
    }

 let parseData = JSON.parse(getUser);
    if (parseData.loggedIn == false) {
        const urlTree: UrlTree = router.parseUrl('Home-page/login');
        return urlTree;
    }

    return true
}
