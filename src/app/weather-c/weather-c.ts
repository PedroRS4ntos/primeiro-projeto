import { Component } from '@angular/core';
import { Weather } from '../services/weather';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-weather-c',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './weather-c.html',
  styleUrl: './weather-c.css'
})
export class WeatherC {

  constructor(private builder: FormBuilder,private weatherService: Weather) {}

  locationsForm = this.builder.group({

    city: ['', Validators.required]
  });

  weatherdata: any;
  locations: any;
  selectedLocation: any;

  obterRegioes() {

    let city = String(this.locationsForm.get('city')?.value);

    this.weatherService.getLatLon(city).subscribe(data => {

      this.locations = data;

      console.log(data);

    })

  }

  obterClima(location: any) {

    this.selectedLocation =location;

    this.weatherService.getWeather(location.lat, location.lon).subscribe(data => {
      this.weatherdata = data;

      console.log(data);
    })
  }
}
