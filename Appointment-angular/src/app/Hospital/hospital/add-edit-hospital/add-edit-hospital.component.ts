import { Component, Input, OnInit } from '@angular/core';
import { MasterService } from 'src/app/Service/master.service';
import { FormsModule } from '@angular/forms';
// import { AddEditHospitalComponent } from "module";

@Component({
  selector: 'app-add-edit-hospital',
  templateUrl: './add-edit-hospital.component.html',
  styleUrls: ['./add-edit-hospital.component.css']
})
export class AddEditHospitalComponent implements OnInit {

  constructor(private service:MasterService) { }

  @Input() depart:any;
  HospitalId= "";
  HospitalName= "";
  HospitalAddress="";
  HospitalContact="";

  ngOnInit(): void {
    this.HospitalId = this.depart.id;
    this.HospitalName = this.depart.name;
    this.HospitalAddress =this.depart.address;
    this.HospitalContact = this.depart.contact;
  }

  addHospital() {
    let hospital = {
      id: this.HospitalId,
      name: this.HospitalName,
      address:"demod Address",
      contact:"9099060141",
    };
    this.service.addHospital(hospital).subscribe(res => {
      alert(res.toString());
    });
  }

  updateHospital() {
    let hospital = {
      id: this.HospitalId,
      name: this.HospitalName,
      address:this.HospitalAddress,
      contact:this.HospitalContact,
    };
    this.service.updateHospital(hospital).subscribe(res => {
      alert(res.toString());
    });
  }

}
