import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Customer } from '../services/customer';

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-details.html',
  styleUrl: './customer-details.css'
})
export class CustomerDetails {

  constructor(private route: ActivatedRoute, private customerService: Customer) {

  }

  customer: any;

  ngOnInit() {

    // pegar o id
    let id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {

      this.customer = this.customerService.getById(+id);
    }
  }

}
