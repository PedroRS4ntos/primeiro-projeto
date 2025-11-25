import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  
  constructor () { }

  update(acesso: boolean) {
    sessionStorage.setItem('podeAcessar', acesso.toString());
  }

  podeAcessar(): boolean {
    let podeAcessarString = sessionStorage.getItem('podeAcessar');

    if (!podeAcessarString) {
      return false;
    }

    return JSON.parse(podeAcessarString);
  }
}
