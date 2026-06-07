import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-show-patient',
  templateUrl: './show-patient.component.html',
  styleUrls: ['./show-patient.component.css']
})
export class ShowPatientComponent implements OnInit {

patientList: any[]=[];

  constructor(private http: HttpClient,private router:Router) { }

  ngOnInit(): void {
    this.readAllPatient();
    //this.refreshPatientList();
  }
  
  readAllPatient(){
    this.http.get<any>('https://localhost:7091/api/Patient/get-all')
      .subscribe(
        response => {
          this.patientList = response;
          //alert('Reading successful');
          console.log('Reading successful:', response);
          //this.router.navigate(['/admin']);
        },
        error => {
          console.error('Reading failed:', error);
          alert('Reading failed');
        }
      );
  }

  deleteClick(item: any) {
    if (confirm('Are you sure??')) {
      this.http.delete<any>(`https://localhost:7091/api/Patient/${item.id}`)
        .subscribe(
          (response) => {
            // Handle success response
           alert('Item deleted successfully');
           this.readAllPatient();                 // Perform any other necessary actions, like updating UI or fetching updated data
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
    this.router.navigateByUrl("/patients/edit/"+item.id)
  }



  refreshPatientList() {
    this.readAllPatient();
    };
  

  // closeClick() {
  //   this.ActivateAddEditHospital = false;
  //   this.refreshHospitalList();
  // }

  // deleteHospital(hospitalId: number): Observable<number> {
  //   const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
  //   return this.http.delete<number>(this.apiUrl + 'Hospital/' + hospitalId, httpOptions);
  // }


}
