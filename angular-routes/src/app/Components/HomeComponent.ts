import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";


@Component({
    selector:'homeComponent', 
    templateUrl:'../HtmlPages/rootPages/Home-page.html', 
    imports: [RouterOutlet, RouterLink], 
    styleUrl:'../Styles/Homepage.scss'
})

export class HomeView{

}