import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-add-edit-patient',
  templateUrl: './add-edit-patient.component.html',
  styleUrls: ['./add-edit-patient.component.css']
})
export class AddEditPatientComponent implements OnInit {

  constructor(private route : ActivatedRoute, private http: HttpClient, private router: Router) { }
  patientId : string = ""
  patient : any

  ngOnInit(): void {
    this.getById();
  }


  getById(){
    this.route.params.subscribe(params => {
      this.patientId = params['id'];
    });
    this.http.get<any>('https://localhost:7091/api/Patient/get?id=' + this.patientId)
      .subscribe(
        response => {
          this.patient = response;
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

  updatePatient(item:any){
    console.log("update hit!!",item)
    var edit: any = this.patient
    edit.mobile = edit.mobile?.toString();
    this.http.put<any>('https://localhost:7091/api/patient/edit', edit)
      .subscribe(
        response => {
          alert(response.message);
          this.router.navigateByUrl("/patients")
        },
        error => {
          alert(error.message);
          this.router.navigateByUrl("/patients")
        }
      );
  }



}
