import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { NewAppointmentComponent } from './Pages/new-appointment/new-appointment.component';
import { AppointmententListComponent } from './Pages/appointmentent-list/appointmentent-list.component';
import { LoginDashboardComponent } from './login-dashboard/login-dashboard.component';
import { AdminLoginComponent } from './login-dashboard/admin-login/admin-login.component';
import { HospitalComponent } from './Hospital/hospital/hospital.component';
import { DepartmentComponent } from './Department/department/department.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';
import { PatientComponent } from './patient/patient.component';
import { AddEditPatientComponent } from './patient/add-edit-patient/add-edit-patient.component';
import { DoctorComponent } from './doctor/doctor.component';
import { AddEditDoctorComponent } from './doctor/add-edit-doctor/add-edit-doctor.component';
import { DoctorRegisterComponent } from './doctor-register/doctor-register.component';

const routes: Routes = [
  {path:'',redirectTo:'dashboard',pathMatch:'full'},
  {path:'Logindashboard', component:LoginDashboardComponent},
  {path:'dashboard',component:DashboardComponent},
  { path:'new',component:NewAppointmentComponent},
  { path:'list',component:AppointmententListComponent},
  {path:'login',component:AdminLoginComponent},
  {path:'hospital',component:HospitalComponent},
  {path:'department',component:DepartmentComponent},
  {path:'patients',component:PatientComponent},
  {path:'patientRegister',component:PatientRegisterComponent},
  {path:'patients/edit/:id',component:AddEditPatientComponent},
  {path:'doctor/edit/:id',component:AddEditDoctorComponent},
  {path:'doctors',component:DoctorComponent},
  {path:'doctorRegister',component:DoctorRegisterComponent},
  
  


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
