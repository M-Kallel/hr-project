import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MotivationsService } from 'src/app/services/motivaions/motivations.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-update-motivation',
  templateUrl: './update-motivation.component.html',
  styleUrls: ['./update-motivation.component.css'],
})
export class UpdateMotivationComponent implements OnInit {
  constructor(
    private mot: MotivationsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  id: any;
  data: any = [];
  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    console.log(this.id);
    this.mot.getDataById(this.id).subscribe((res: any) => {
      this.data = res;
      console.log(this.data);
    });
  }
  updateData() {
    this.mot.updateData(this.id, this.data).subscribe(
      (data) => {
        console.log(data);
        Swal.fire('Succes !!', 'motivation Updated', 'success').then((e) => {
          this.router.navigate(['/admin/Motivations']);
        });
      },
      (error) => {
        console.log(error);
        Swal.fire('Error', 'Error in Updating motivation', 'error');
      }
    );
  }
  close() {
    this.router.navigate(['/admin/Motivations']);
  }
}
