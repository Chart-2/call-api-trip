import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Trip } from '../../services/api/trip';
import { TripGetResponse } from '../../model/response/trip_get_res';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail.html',
  styleUrls: ['./detail.css']
})
export class Detail implements OnInit {


 trip: TripGetResponse | null = null;
 id: number | null = null;
  constructor(
    private route: ActivatedRoute,
    private tripService: Trip,
    private router: Router,
    private cdr: ChangeDetectorRef      // ✅ เพิ่มตรงนี้
  ) {}

  async ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    
    // console.log('ID จาก URL:', this.id);

    if (this.id) {
      this.trip = await this.tripService.getOneTrip(this.id);
      this.cdr.detectChanges();         // ✅ บังคับให้ Angular อัปเดต UI ทันที
    }
  }

  goBack() {
    this.router.navigate(['/']); // กลับไปหน้า main
  }

   async dalete() {
 try {
      const ok = confirm(`ยืนยันบันทึกการแก้ไขทริป #${this.id}?`);
      if (ok) {
        await this.tripService.DaleteTrip(this.id);
        alert('ลบข้อมูลสำเร็จ');
        this.router.navigate(["/"]);
      }
    } catch (error) {
      console.log('ลบข้อมูลไม่สำเร็จ', error);
    }
}
  

  

}
