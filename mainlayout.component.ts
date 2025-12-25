import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../../share/component/sidebar/sidebar.component';
import { NavbarComponent } from '../../../share/component/navbar/navbar.component';
import { FooterComponent } from '../../../share/component/footer/footer.component';

@Component({
  selector: 'app-mainlayout',
  imports: [RouterOutlet,SidebarComponent,NavbarComponent,FooterComponent],
  templateUrl: './mainlayout.component.html',
  styleUrl: './mainlayout.component.css'
})
export class MainlayoutComponent {

}
