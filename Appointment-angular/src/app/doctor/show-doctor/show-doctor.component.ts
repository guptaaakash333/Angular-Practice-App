import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-doctor',
  templateUrl: './show-doctor.component.html',
  styleUrls: ['./show-doctor.component.css']
})
export class ShowDoctorComponent implements OnInit {

  constructor(private http: HttpClient,private router:Router) { }

  ngOnInit(): void {
    this.readAllDoctor();
  }

  doctorList :any[]=[];


  readAllDoctor(){
    debugger
    this.http.get<any>('https://localhost:7091/api/Doctor/get-all')
    .subscribe(
      response => {
        this.doctorList = response;
        console.log('Reading successful:', response);
        //this.router.navigate(['/admin']);
      },
      error => {
        console.error('Reading failed:', error);
        alert('Reading failed');
      }
    );
  }



  deleteDoctor(item: any) {
    if (confirm('Are you sure??')) {
      this.http.delete<any>(`https://localhost:7091/api/Doctor/edit/${item.id}`)
        .subscribe(
          (response) => {
            // Handle success response
           alert('Item deleted successfully');
           //this.readAllPatient();                 // Perform any other necessary actions, like updating UI or fetching updated data
          },
          (error) => {
            // Handle error response
            console.error('Error deleting item:', error);
            // Perform any error handling actions
          }
        );
    }
  }


  editClick(item: any) {
    debugger
    this.router.navigateByUrl("doctor/edit/"+item.id)
  }
  
}