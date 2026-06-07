import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NewAppointmentComponent } from './Pages/new-appointment/new-appointment.component';
import { AppointmententListComponent } from './Pages/appointmentent-list/appointmentent-list.component';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { LoginDashboardComponent } from './login-dashboard/login-dashboard.component';
import { AdminLoginComponent } from './login-dashboard/admin-login/admin-login.component';
import { DepartmentComponent } from './Department/department/department.component';
import { AddEditDepartmentComponent } from './Department/department/add-edit-department/add-edit-department.component';
import { ShowDepartmentComponent } from './Department/department/show-department/show-department.component';
import { HospitalComponent } from './Hospital/hospital/hospital.component';
import { AddEditHospitalComponent } from './Hospital/hospital/add-edit-hospital/add-edit-hospital.component';
import { ShowHospitalComponent } from './Hospital/hospital/show-hospital/show-hospital.component';
import { PatientComponent } from './patient/patient.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';
import { DoctorComponent } from './doctor/doctor.component';
import { AddEditPatientComponent } from './patient/add-edit-patient/add-edit-patient.component';
import { ShowPatientComponent } from './patient/show-patient/show-patient.component';
import { AddEditDoctorComponent } from './doctor/add-edit-doctor/add-edit-doctor.component';
import { ShowDoctorComponent } from './doctor/show-doctor/show-doctor.component';
import { DoctorRegisterComponent } from './doctor-register/doctor-register.component';


@NgModule({
  declarations: [
    AppComponent,
    NewAppointmentComponent,
    AppointmententListComponent,
    DashboardComponent,
    LoginDashboardComponent,
    AdminLoginComponent,
    DepartmentComponent,
    AddEditDepartmentComponent,
    ShowDepartmentComponent,
    HospitalComponent,
    AddEditHospitalComponent,
    ShowHospitalComponent,
    PatientComponent,
    PatientRegisterComponent,
    DoctorComponent,
    AddEditPatientComponent,
    ShowPatientComponent,
    AddEditDoctorComponent,
    ShowDoctorComponent,
    DoctorRegisterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
