import { routes } from './../app.routes';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [MatCardModule,
    MatButtonModule,
    RouterOutlet,
    RouterLinkActive,
    RouterLink,
    FormsModule,],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  IDdata!: string;
  passwordData!: string;
  checkPasswordData!: string;
  numberData!: string;
  emailData!: string;

  constructor(private router: Router) { }


  ngOnInit(): void {





  }

}
