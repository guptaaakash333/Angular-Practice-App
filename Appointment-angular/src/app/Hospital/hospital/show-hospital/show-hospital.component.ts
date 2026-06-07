import { Component, OnInit } from '@angular/core';
import { MasterService } from 'src/app/Service/master.service';

@Component({
  selector: 'app-show-hospital',
  templateUrl: './show-hospital.component.html',
  styleUrls: ['./show-hospital.component.css']
})
export class ShowHospitalComponent implements OnInit {

  constructor(private service:MasterService) { }

  HospitalList:any=[];
  ModalTitle="";
  ActivateAddEditHospital:boolean=false;
  depart:any;

  HospitalFilter ="";
  HospitalNameFilter="";
  HospitalListWithoutFilter:any=[];


  ngOnInit(): void {
    this.refreshHospitalList();
  }

  addClick(){
    this.depart = {
      id: "0",
      name: ""
    }
    this.ModalTitle="Add Hopspital";
    this.ActivateAddEditHospital=true;
  }

  editClick(item: any) {
    this.depart = item;
    this.ModalTitle = "Edit Hospital";
    this.ActivateAddEditHospital = true;
  }

  deleteClick(item: any) {
    if (confirm('Are you sure??')) {
      this.service.deleteHospital(item.id).subscribe(data => {
        alert(data.toString());
        this.refreshHospitalList();
      })
    }
  }

  closeClick() {
    this.ActivateAddEditHospital = false;
    this.refreshHospitalList();
  }


  refreshHospitalList() {
    this.service.getHospitalList().subscribe(data => {
      this.HospitalList = data;
      this.HospitalListWithoutFilter = data;
    });
  }

  sortResult(prop: any, asc: any) {
    this.HospitalList = this.HospitalListWithoutFilter.sort(function (a: any, b: any) {
      if (asc) {
        return (a[prop] > b[prop]) ? 1 : ((a[prop] < b[prop]) ? -1 : 0);
      }
      else {
        return (b[prop] > a[prop]) ? 1 : ((b[prop] < a[prop]) ? -1 : 0);
      }
    });
  }

  FilterFn() {
    var HospitalFilter = this.HospitalFilter;
    var HospitalNameFilter = this.HospitalNameFilter;

    this.HospitalList = this.HospitalListWithoutFilter.filter(
      function (el: any) {
        return el.hospitalId.toString().toLowerCase().includes(
          HospitalFilter.toString().trim().toLowerCase()
        ) &&
          el.HospitalName.toString().toLowerCase().includes(
            HospitalNameFilter.toString().trim().toLowerCase())
      }
    );

  }

}
