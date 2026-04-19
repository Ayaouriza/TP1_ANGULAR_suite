import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.html',
  styleUrl: './profil.css'
})
export class ProfilComponent {

  nom: string = 'Ouriza';
  prenom: string = 'Aya';
  email: string = 'aya@email.com';
  niveau: string = 'Débutant Angular';

}