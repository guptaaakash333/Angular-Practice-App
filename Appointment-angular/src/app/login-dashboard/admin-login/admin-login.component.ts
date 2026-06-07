import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormControl,FormBuilder, NgForm} from '@angular/forms';
import { MasterService } from 'src/app/Service/master.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent implements OnInit {

  public invalidLogin: boolean = false;

  constructor(private router: Router, private http: HttpClient) { }

  ngOnInit(): void {
  }

  public login = (form: NgForm) => {
    const credentials: any = {
      username : form.value.username,
      password: form.value.password
    }

    this.http.post('https://localhost:7091/api/authenticate/login',
      credentials
    ).subscribe({
      next: (response) => {
        debugger
        alert("User login successful");
        const token = (<any>response).token;
        const refreshToken = (<any>response).refreshToken;
        const role = (<any>response).roles;
        localStorage.setItem("accessToken", token);
        localStorage.setItem("refreshToken", refreshToken);
        localStorage.setItem("roles", role);
        this.invalidLogin = false;
        if(role == "Admin")
          this.router.navigate(["/hospital"]);
        else if(role == "Patient"){
          this.router.navigate(["/patient"]);
        }
        else if(role == "Doctor"){
          this.router.navigate(["/doctor"]);
        }
      },
      error: (err) => {
        alert("Invalid username or password.")
        console.error(err)
        this.invalidLogin = true;
      },
      complete: () => console.info('Login complete')
    });
  }
}













  
//   loginForm:FormGroup;

//   constructor(private formBuilder:FormBuilder,private loginSerevice:MasterService,private router:Router){
//     this.loginForm = this.formBuilder.group({
//       username:['',Validators.required],
//       password:['',Validators.required]
//     })
//   }

//   onSubmit(){
//     if(this.loginForm.invalid){
//       return;
//     }
//     this.loginSerevice.login(this.loginForm.value)
//       .subscribe(
//         response =>{
//           console.log('Login Successful',response);
//           alert('Login Successful');
//           this.router.navigate(['dashboard'])
//         },
//         error =>{
//           console.error('Login failed',error)
//           alert('Login failed');
//         }
//       );
//   }
//   ngOnInit(): void {
    
//   }

//   // submit(username:string ,password:any){
//   //   if(this.loginForm.validate){
//   //     this.service.getAdminLogin(this.loginForm.value)
//   //   }

//   // }
// }
