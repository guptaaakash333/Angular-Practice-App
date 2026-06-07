import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  readonly apiUrl = 'https://localhost:7091/api/';

  constructor(private http: HttpClient) { }

  // login(credential:any){
  //   return this.http.post<any>('http://localhost:7091/api/Authenticate/login',credential);
  // }

  getHospitalList(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + 'Hospital/get-all');
  }

  addHospital(hospital: any): Observable<any> {
    console.log("model=",hospital)
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.post<any>(this.apiUrl + 'Hospital/addhospital', hospital, httpOptions);
  }

  updateHospital(hospital: any): Observable<any> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.put<any>(this.apiUrl + 'Hospital/edit-hospital', hospital, httpOptions);
  }

  deleteHospital(hospitalId: number): Observable<number> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.delete<number>(this.apiUrl + 'Hospital/' + hospitalId, httpOptions);
  }


  // Department
  getDepartmentList(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl + 'Department/get-all');
  }

  addDepartment(dept: any): Observable<any> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.post<any>(this.apiUrl + 'Department/add-department', dept, httpOptions);
  }

  updateDepartment(dept: any): Observable<any> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.put<any>(this.apiUrl + 'Department/edit-department', dept, httpOptions);
  }

  deleteDepartment(deptId: number): Observable<number> {
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
    return this.http.delete<number>(this.apiUrl + 'Department/' + deptId, httpOptions);
  }

  // getAdminLogin(){
  //   return this.http.get<any[]>(this.apiUrl + '/Authenticate/login');

  // }
}
