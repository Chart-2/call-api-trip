import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Trip } from '../../services/api/trip';
import { TripGetResponse } from '../../model/response/trip_get_res';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit {

  id: number | null = 0;          // ✅ id ของข้อมูลที่แก้ไข
  trip_map: TripGetResponse[] = [];
  filteredCountries: string[] = [];

  name = '';
  destinationId: number | null = null;
  country: string | null = null;
  cover = '';
  detail = '';
  price = 0;
  duration = 0;

  saved = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripService: Trip,
    private cdr: ChangeDetectorRef,
    
  ) {
    
  }

  zones: { value: number; name: string }[] = [
    { value: 1, name: 'เอเชีย' },
    { value: 2, name: 'ยุโรป' },
    { value: 3, name: 'เอเชียตะวันออกเฉียงใต้' },
    { value: 4, name: 'โอเชียเนีย' },
    { value: 5, name: 'ตะวันออกกลาง' },
    { value: 6, name: 'แอฟริกา' },
    { value: 7, name: 'อเมริกาเหนือ' },
    { value: 8, name: 'อเมริกาใต้' },
    { value: 9, name: 'ประเทศไทย' },
  ];

  countriesByZone: Record<number, string[]> = {
    1: [
      'ญี่ปุ่น',
      'จีน',
      'ไต้หวัน',
      'ฮ่องกง',
      'เกาหลีใต้',
      'อินเดีย',
      'ศรีลังกา',
      'เนปาล',
      'ภูฏาน',
      'มัลดีฟส์',
      'มองโกเลีย',
      'อุซเบกิสถาน',
    ],
    2: [
      'ไอซ์แลนด์',
      'เยอรมันนี',
      'ฝรั่งเศส',
      'สเปน',
      'อิตาลี',
      'สวิตเซอร์แลนด์',
      'เนเธอร์แลนด์',
      'ออสเตรีย',
      'เช็ก',
      'นอร์เวย์',
      'เดนมาร์ก',
      'สวีเดน',
      'ฟินแลนด์',
      'กรีซ',
      'โปรตุเกส',
    ],
    3: [
      'สิงคโปร์',
      'เวียดนาม',
      'ลาว',
      'มาเลเซีย',
      'กัมพูชา',
      'เมียนมา',
      'อินโดนีเซีย',
      'ฟิลิปปินส์',
      'บรูไน',
      'ติมอร์-เลสเต',
    ],
    4: ['ออสเตรเลีย', 'นิวซีแลนด์', 'ฟิจิ'],
    5: [
      'สหรัฐอาหรับเอมิเรตส์',
      'กาตาร์',
      'โอมาน',
      'บาห์เรน',
      'จอร์แดน',
      'อิสราเอล',
      'เลบานอน',
      'ซาอุดีอาระเบีย',
    ],
    6: [
      'โมร็อกโก',
      'อียิปต์',
      'เคนยา',
      'แทนซาเนีย',
      'แอฟริกาใต้',
      'เอธิโอเปีย',
      'เซเชลส์',
    ],
    7: ['สหรัฐอเมริกา', 'แคนาดา', 'เม็กซิโก'],
    8: ['บราซิล', 'อาร์เจนตินา', 'เปรู', 'ชิลี', 'โคลอมเบีย'],
    9: ['ประเทศไทย'],
  };


  async ngOnInit() {
  // ✅ อ่านค่า id จาก query string เช่น /edit?id=5
  const idParam = this.route.snapshot.paramMap.get('id');
  
  if (idParam) {
    this.id = Number(idParam);

    const data = await this.tripService.getTripByid(this.id);
    if (data) {
      this.name = data.name;
     
      this.country = data.country;
      this.cover = data.coverimage;
      this.detail = data.detail;
      this.price = data.price;
      this.duration = data.duration;

      // โหลดประเทศตามโซน
      this.destinationId = this.findZoneIdByCountry(this.country);
      this.filteredCountries =
        this.destinationId == null
          ? []
          : this.countriesByZone[this.destinationId] ?? [];
      console.log(data)
      this.cdr.detectChanges();
    }
  }
}

  findZoneIdByCountry(country: string | null): number | null {
    if (!country) return null;
    for (const [zoneId, counters] of Object.entries(this.countriesByZone)) {
      if (counters.includes(country)) return Number(zoneId);
    }
    return null;
  }
  onZoneChange() {
    this.country = null;
    const zid = this.destinationId;
    this.filteredCountries = zid == null ? [] : this.countriesByZone[zid] ?? [];
    this.cdr.detectChanges();
  }
  

  async addfrom() {
    if (!this.name.trim()) { alert('กรุณากรอกชื่อทริป'); return; }
    if (!this.destinationId) { alert('กรุณาเลือกโซน'); return; }
    if (!this.country) { alert('กรุณาเลือกประเทศ'); return; }

    const body = {
      name: this.name.trim(),
      country: this.country,
      destinationid: Number(this.destinationId),
      coverimage: this.cover.trim(),
      detail: this.detail.trim(),
      price: Number(this.price) || 0,
      duration: Number(this.duration) || 0,
    };

    if (this.id) {
      // ✅ โหมดแก้ไข
      var ok = confirm('คุณต้องการแก้ไขข้อมูลใช่มั้ย');
      if (ok) {
        const updated = await this.tripService.editTrip(this.id, body);
        if (updated) {
          alert('แก้ไขสำเร็จ');
          this.router.navigate(['/']);
        }
      }
    } else {
      // ✅ โหมดเพิ่มใหม่
      var ok = confirm('คุณต้องการเพิ่มข้อมูลใช่มั้ย');
      if (ok) {
        const created = await this.tripService.postAddTrip(body);
        if (created) {
          this.saved = true;
          setTimeout(() => (this.saved = false), 2000);
        }
      }
    }
    this.cdr.detectChanges();
  }

  resetForm() {
    this.name = '';
    this.destinationId = null;
    this.country = null;
    this.cover = '';
    this.detail = '';
    this.price = 0;
    this.duration = 0;
    this.saved = false;
  }

  goBack() {
    this.router.navigate(['/']);
  }

  
}