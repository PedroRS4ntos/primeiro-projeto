import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormBuilder, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
// import { NgForOf } from "../../../node_modules/@angular/common/common_module.d";

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})
export class ReactiveForm {

  constructor(private formBuilder: FormBuilder) {

  }

  // Utilizando FormGroup e FormControl
  // profileForm = new FormGroup({
  //   name: new FormControl(''),
  //   cpf: new FormControl(''),
  //   address: new FormGroup (
  //     {
  //       street: new FormControl(''),
  //       city: new FormControl(''),
  //       state: new FormControl(''),
  //       zip: new FormControl('')
  //     }
  //   )

  // });

  //Utilizando FormBuilder
  profileForm = this.formBuilder.group({
    name: ['', Validators.required],
    cpf: ['', Validators.required],
    address: this.formBuilder.group({
      street: [''],
      city: [''],
      state: [''],
      zip: ['']
    }),
    nicknames: this.formBuilder.array([this.formBuilder.control('')])
  })

  get apelidos() {
    return this.profileForm.get('nicknames') as FormArray
  }

  preenchimentoRelampago() {
    this.profileForm.patchValue({
      name: 'Pedro',
      cpf: '01234567891',
      address: {
        street: 'R dos anjos',
        city: 'San Francisco',
        state: 'California',
        zip: '01234567'
      }
    });
  }

  adicionarApelido() {
    this.apelidos.push(this.formBuilder.control(''));
  }

  submitForm() {
    console.warn(this.profileForm.value);
  }
}
