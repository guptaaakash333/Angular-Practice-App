import { Component, OnInit } from '@angular/core';
import { MasterService } from '../Service/master.service';

@Component({
  selector: 'app-login-dashboard',
  templateUrl: './login-dashboard.component.html',
  styleUrls: ['./login-dashboard.component.css']
})
export class LoginDashboardComponent implements OnInit {

  constructor(private service:MasterService) { }

  ngOnInit(): void {
  }
  
}
