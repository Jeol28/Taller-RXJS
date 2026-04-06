import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from './models/User';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  ROOT_URL = "https://dummyjson.com"
  title = 'Taller RXJS';
  txtUser:string  = "";

  constructor( private http:HttpClient){}

  usuario: User | null = null;

  searchUser(){

    this.http.get(`${this.ROOT_URL}/users/1`).subscribe({
      next: (userInfo: any) => {
        if(userInfo.length>0){
          this.usuario = userInfo[0];
        } else {
          this.usuario = null;
        }
      }
    })

  }
}
