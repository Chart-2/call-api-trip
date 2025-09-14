import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Constants } from '../../config/constants';
import { TripGetResponse } from '../../model/response/trip_get_res';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Trip {
  
  constructor(private constants : Constants, private http: HttpClient) {}

  public async getTrip(options?: any) {
    const url = this.constants.API_ENDPOINT + '/trip';
    const response = await lastValueFrom(this.http.get(url));
    return response as TripGetResponse[];
  }

  public async getOneTrip(id: number): Promise<TripGetResponse | null> {
    const url = `${this.constants.API_ENDPOINT}/trip/${id}`;
    const response = await lastValueFrom(this.http.get(url));
    return response as TripGetResponse;
  }

  public async getTripByName(name: string, options?: any) {
    const url = this.constants.API_ENDPOINT + '/trip';
    const response = await lastValueFrom(
      this.http.get(url, {
        params: {
          name: name,
        },
      })
    );
    return response as TripGetResponse[];
  }
public async getTripByCountry(country: string) {
  const url = this.constants.API_ENDPOINT + '/trip';
  const response = await lastValueFrom(
    this.http.get(url, {
      params: { 
        country: country 
    },
    })
  );
  return response as TripGetResponse[];
}

public async editTrip(id: any,body: any) {
    const url = this.constants.API_ENDPOINT + '/trip/' + id;
    const response = await lastValueFrom(this.http.put(url, body));
    return response ;
  }

  public async postAddTrip(body: any) {
    const url = this.constants.API_ENDPOINT + '/trip';
    const response = await lastValueFrom(this.http.post(url, body));
    return  response;
  }
   public async DaleteTrip(id: any) {
    const url = this.constants.API_ENDPOINT + '/trip/' + id;
    const response = await lastValueFrom(this.http.delete(url));
    return response ;
  }
  public async getTripByid(id: any) {
    const url = this.constants.API_ENDPOINT + '/trip/' + id;
    const response = await lastValueFrom(this.http.get<TripGetResponse>(url));
    return response ;
  }

}