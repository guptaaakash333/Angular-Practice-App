import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormControl,Validator, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-doctor-register',
  templateUrl: './doctor-register.component.html',
  styleUrls: ['./doctor-register.component.css']
})
export class DoctorRegisterComponent implements OnInit {
    id:string='';
    firstName:string='';
    lastName:string='';
    username: string='';
    password: string='';
    email:string='';
     mobile:string='';
    //mobile = new FormControl('', [Validators.required, Validators.pattern('[0-9]{10}')]);
    address: string='';
    fees:any=0;
    departmentId:any=0;
    hospitalId:any=0;
    departmentName:string= '';
    hospitalName:string='';
    dob:Date=new Date(2024,12,12);

  // Assuming you have a list of hospitals,departmenrts
  hospitals: any[] = []; 
  departments: any[] = []

  constructor(private http: HttpClient,private router:Router) { }

  ngOnInit(): void {
    this.fetchDepartments();
    this.fetchHospitals();
  }
  submitForm() {
    let doctor = {
      id :'0',
      firstName:this.firstName,
    lastName:this.lastName,
    username: this.username,
    password: this.password,
    email:this.email,
    mobile:this.mobile,
    address: this.address,
    dob:this.dob,
    fees:this.fees,
    departmentId:this.departmentId,
    hospitalId:this.hospitalId,
    departmentName:this.hospitalName,
    hospitalName:this.hospitalName
    };
    // now sending the doctor data to api
    this.http.post<any>('https://localhost:7091/api/Authenticate/register-doctor', doctor)
      .subscribe({
        next: response => {
          console.log('API response:', response);
          alert('Doctor Register Successfully !')               // Handle response from the server, e.g., show success message

          this.router.navigate(['/dashboard']);
        },
        error: error => {
          console.error('Error occurred:', error);
          alert('Register Failed !')
          // Handle error, e.g., show error message to the user
        }
      });
  }
  
  fetchHospitals() {
    this.http.get<any>('https://localhost:7091/api/Hospital/get-all')
      .subscribe(
        response => {
          this.hospitals = response;
        },
        error => {
          console.error('Error fetching hospitals:', error);
        }
      );
  }

  fetchDepartments() {
    this.http.get<any>('https://localhost:7091/api/Department/get-all')
      .subscribe(
        response => {
          this.departments = response;
        },
        error => {
          console.error('Error fetching departments:', error);
        }
      );
  }

  // get mobileControl() {
  //   return this.mobile;
  // }
}
