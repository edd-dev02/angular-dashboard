import { Component } from '@angular/core';
import User from './pages/user/user.component';
import { RouterModule } from '@angular/router';
import { SideMenu } from '../shared/side-menu/side-menu.component';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, SideMenu],
  templateUrl: './dashboard.component.html',
  styles: ``,
})
export default class DashboardComponent {

}
