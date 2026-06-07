import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-edit-doctor',
  templateUrl: './add-edit-doctor.component.html',
  styleUrls: ['./add-edit-doctor.component.css']
})
export class AddEditDoctorComponent implements OnInit {

  constructor(private route : ActivatedRoute, private http: HttpClient, private router: Router) { }

  hospitals: any[] = []; 
  departments: any[] = []

  ngOnInit(): void {
    this.fetchDepartments();
    this.fetchHospitals();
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
}
