import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MotivationsService } from 'src/app/services/motivaions/motivations.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-motivations',
  templateUrl: './motivations.component.html',
  styleUrls: ['./motivations.component.css']
})
export class MotivationsComponent  implements OnInit{
  constructor(private mot: MotivationsService, private snack: MatSnackBar) { }
  ngOnInit(): void {
    this.getData()

  }
  Array: any=[]

  deleteMot(id: number,i:number) {
    Swal.fire({
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      title: 'Are you sure,want to delete this motivation'
    }).then((result) => {
      if (result.isConfirmed) {
        this.mot.deleteData(id).subscribe(
          (data) => {
            // this.Array = this.Array.filter((departement: Departements) => departement.id != id);
            this.Array.splice(i)

            console.log(data);
            this.snack.open('motivation deleted', '', {
              duration: 3000
            });
          }, (error) => {
            Swal.fire('Erreur', 'Erreur de suppression', 'error');
            this.snack.open(error.error.error, '', {
              duration: 3000
            });

            console.log(error)
          }
        )

      }
    })

  }
  getData() {
    this.mot.getData().subscribe(
      (data: any) => {
      this.Array = data
      console.log(data);
      // this.dtTrigger.next(null)
    }, (error) => {
      console.log(error)
      Swal.fire("Error!! ", "Error in loading data", 'error');
    }



    )
  }
  searchMotivation = ""
  search() {
    this.mot.search(this.searchMotivation).subscribe(data => {
      this.Array = data
    })

  }


}
