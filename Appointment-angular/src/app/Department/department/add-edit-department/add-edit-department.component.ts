import { Component, Input, OnInit } from '@angular/core';
import { MasterService } from 'src/app/Service/master.service';

@Component({
  selector: 'app-add-edit-department',
  templateUrl: './add-edit-department.component.html',
  styleUrls: ['./add-edit-department.component.css']
})
export class AddEditDepartmentComponent implements OnInit {

  constructor(private service: MasterService) { }

  @Input() depart: any;
  id = "";
  name = "";

  ngOnInit(): void {

    this.id = this.depart.id;
    this.name = this.depart.name;
  }

  addDepartment() {
    var dept = {
      id: this.id,
      name: this.name
    };
    this.service.addDepartment(dept).subscribe(res => {
      alert(res.toString());
    });
  }

  updateDepartment() {
    var dept = {
      id: this.id,
      name: this.name
    };
    this.service.updateDepartment(dept).subscribe(res => {
      alert(res.toString());
    });
  }

}
