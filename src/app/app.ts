import { Component } from '@angular/core';
import { SalutationComponent } from './salutation/salutation';
import { ProfilComponent } from './profil/profil'; // 👈 ajoute ça

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SalutationComponent, ProfilComponent], // 👈 ajoute ici
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  titre = 'Mon Application Angular';
}