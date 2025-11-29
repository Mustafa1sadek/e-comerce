import { Component } from '@angular/core';
import { FormGroup , FormControl, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../services/get-api';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  constructor(private _ApiService:ApiService , private router:Router) {}
  loginForm:FormGroup = new FormGroup({
    email:new FormControl(),
    password:new FormControl(),
  })

  isError:boolean = false
  error!:string


  submitLogin(){
    this._ApiService.login(this.loginForm.value).subscribe({
      next:(data)=>{
        var token = data.data.token
        console.log(token);

        if (token) {
          this.router.navigate(['/']);
          localStorage.setItem("token" , token)
          this._ApiService.logedIn()
        }
      },
      error:(err)=>{
        this.isError = true
        this.error = err.error.message
        console.log(this.error);
      }
    })
  }
}
