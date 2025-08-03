import { Motivation } from './../../../Models/motivations/motivation';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MotivationsService } from 'src/app/services/motivaions/motivations.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-motivation',
  templateUrl: './add-motivation.component.html',
  styleUrls: ['./add-motivation.component.css']
})
export class AddMotivationComponent implements OnInit  {
  Motivation = new Motivation;

  constructor(private mots: MotivationsService, private snack: MatSnackBar, private route: Router) { }
  ngOnInit(): void {
  }
  close() {
    this.route.navigate(['/admin/Motivations']);
  }
  AddMotivations() {

    this.mots.insertData(this.Motivation).subscribe(
      (data: any) => {
        console.log(data);
        Swal.fire('Succes !!', 'Le motivation a été ajouté avec succès', 'success').then((e) => {
          this.route.navigate(['/admin/Motivations'])
        })

      }, (error) => {
        console.log(error);
        console.log(Object.values(error.error.error)[0])
        const erors = Object.values(error.error.error)[0]

        this.snack.open(erors + '', '', {
          duration: 3000
        })
      }
    )
  }

}
