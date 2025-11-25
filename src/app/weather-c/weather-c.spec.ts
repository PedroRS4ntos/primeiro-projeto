import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherC } from './weather-c';

describe('WeatherC', () => {
  let component: WeatherC;
  let fixture: ComponentFixture<WeatherC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeatherC);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
