import { Component , OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../services/get-api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {

  constructor(private _ApiService:ApiService , private router:Router){}





    signupForm:FormGroup = new FormGroup({
    fullName:new FormControl(),
    email:new FormControl(),
    password:new FormControl(),
    confirmPassword:new FormControl(),
  })


  submitSignup() {
    this._ApiService.Register(this.signupForm.value).subscribe({
      next:data =>{
        const token = data.data.token
        this.signupForm.reset();
        localStorage.setItem("token" , token)
        this.router.navigate(['/']);
        this._ApiService.logedIn()

      }
    })
  }


  ngOnInit(): void {
  }


}

