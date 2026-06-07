import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
//import { PatientComponent } from '../patient/patient.component';

@Component({
  selector: 'app-patient-register',
  templateUrl: './patient-register.component.html',
  styleUrls: ['./patient-register.component.css']
})
export class PatientRegisterComponent implements OnInit {
    id:string='';
    firstName:string= '';
    lastName:string= '';
    username: string= '';
    password: string= '';
    email: string= '';
    mobile: string= '';
    address: string= '';
    dob:Date=new Date(1990,12,12); // Set default date to today
    
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit(): void {
  }

  registerPatient(){
    let patient = {
      id:'0',
    firstName:this.firstName,
    lastName:this.lastName,
    username: this.username,
    password:this.password,
    email: this.email,
    mobile: this.mobile,
    address: this.address,
    dob:this.dob,
    };

    // Send patient data to your API endpoint
    this.http.post<any>('https://localhost:7091/api/Authenticate/register', patient)
      .subscribe({
        next: response => {
          console.log('API response:', response);
          this.router.navigate(['/dashboard']);
          // Handle response from the server, e.g., show success message
        },
        error: error => {
          console.error('Error occurred:', error);
          alert(error.message)
          // Handle error, e.g., show error message to the user
        }
      });
  }

}
