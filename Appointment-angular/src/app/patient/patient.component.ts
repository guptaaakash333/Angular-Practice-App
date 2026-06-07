import { HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpEvent } from '@angular/common/http';


@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.css']
})
export class PatientComponent implements OnInit {


  constructor(private http: HttpClient) { }

  ngOnInit(): void {
  }

  readonly apiUrl = 'https://localhost:7091/api/';
  

  // Patient

  getPatientList(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + 'employee/GetEmployee');
  }

  // addPatient(patient: any): Observable<any> {
  //   const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
  //   return this.http.post<any>(this.apiUrl + 'employee/AddEmployee', patient, httpOptions);
  // }

  updatePatient(patient: any): Observable<any> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.put<any>(this.apiUrl + 'employee/UpdateEmployee/', patient, httpOptions);
  }

  // deletePatient(patientId: number): Observable<number> {
  //   const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
  //   return this.http.delete<number>(this.apiUrl + 'employee/DeleteEmployee/' + patientId, httpOptions);
  // }

}
