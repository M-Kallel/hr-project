import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MotivationsService } from 'src/app/services/motivaions/motivations.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-motivation',
  templateUrl: './motivation.component.html',
  styleUrls: ['./motivation.component.css']
})
export class MotivationComponent implements OnInit {
  constructor(private mot: MotivationsService, private snack: MatSnackBar) { }
  ngOnInit(): void {
    this.getData()
  }
  Array: any=[]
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
