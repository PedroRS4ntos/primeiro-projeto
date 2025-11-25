import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  estilizarTitulo = false;

  //botaoClass = 'botao vermelho';
  // mas também pode ser...

  // botaoClass = {'botao', 'vermelho'};

  // ou

  botaoClass = {botao: true, vermelho: true}

  message = 'Meu primeiro Data Binding!';

  imagePath = 'assets/foto.webp';

  imageWidth = 400;
  
  isDisabled = true;

  ariaLabel = 'Fechar';

  nomeCliente = '';

  // botaoFechar = `
  //   border: 1px solid;
  //   border-radius: 45px;
  //   padding: 5px;
  //   width: 30px;
  //   height: 30px;
  //   display: flex;
  //   justify-content: center;
  //   align-items: center
  // `;

//mas também pode ser feito dessa forma...

botaoFechar = {
    border: '1px solid',
    'border-radius': '45px',
    padding: '5px',
    width: '30px',
    height: '30px',
    display: 'flex',
    'justify-content': 'center',
    'align-items': 'center'
}
  enableCloseButton() {
    this.isDisabled = !this.isDisabled;
}

    aplicarEstiloNoTitulo() {
      this.estilizarTitulo = !this.estilizarTitulo;

      this.botaoClass = {
        botao: true,
        vermelho: !this.botaoClass.vermelho
      };

      this.imageWidth += 10;
  }
}
