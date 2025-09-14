import { Component ,ChangeDetectorRef, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { lastValueFrom } from 'rxjs/internal/lastValueFrom';
import { TripGetResponse } from '../../model/response/trip_get_res';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Trip } from '../../services/api/trip';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-main',
  imports: [CommonModule, MatButtonModule, HttpClientModule,MatFormFieldModule,MatInputModule,MatSelectModule,RouterLink],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main implements OnInit {
   constructor(private http: HttpClient, private tripService : Trip,private cdr:ChangeDetectorRef) {}
  trips: TripGetResponse[] = [];
  countries: string[] = [];
  selectedCountry: string = '';

   async ngOnInit() {
    // ดึงข้อมูลทั้งหมด
    const allTrips = await this.tripService.getTrip();
    this.trips = allTrips;

    // ดึงเฉพาะประเทศที่ไม่ซ้ำกัน
    this.countries = Array.from(new Set(allTrips.map(t => t.country)));
    this.cdr.detectChanges();
  }

  async callApi() {
    this.trips = await this.tripService.getTrip();
  }

  async findOne(input: HTMLInputElement) {
    const id = Number(input.value);
    const result = await this.tripService.getOneTrip(id);
    this.trips = result ? [result] : [];
  }

  async findName(input: HTMLInputElement) {
    this.trips = await this.tripService.getTripByName(input.value);
    this.trips = this.trips.filter(trip =>
      trip.name.toLowerCase().includes(input.value.toLowerCase())
    );
  }

  async findByCountry(input: string) {
    console.log(this.selectedCountry);
    
    if (!this.selectedCountry) return;
    this.trips = await this.tripService.getTripByCountry(this.selectedCountry);
    this.trips = this.trips.filter(trip =>
      trip.country.toLowerCase().includes(input.toLowerCase())
    );
  }
  
}
