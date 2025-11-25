import { helloWorld } from "./hello";
import { pi, RandomNumbers } from "./math";

function calcularArea() {
    const obj = {width: 10, height: 30};

    const area = obj.width * obj.height;

    return area;
}

function usuario() {
    const usuario = {
        nome: "Pedro",
        idade: 22
    }
}

function calculo() {
    return Math.random() < 5;
}

function validacao() {
    const valor = Math.random() < 0.5 ? 'a' : 'b';
    
    if (valor == 'a') {
        //cai aqui
    }

    else if (valor == 'b') {
        //cai aqui
    }
}

function exibirMensagem(pessoa: string, data: string) {

    console.log(`Olá ${pessoa}, hoje é ${data}`);

    // Outra forma de se fazer: console.log('Olá' + pessoa + ', hoje é ' + data);
}

exibirMensagem('Pedro', '18/08/2025');

let mensagem: string = 'Hello World';

let mensagem2 = 'Hello world';

let number: number = 3;

let number2 = 3;

//let obj:any = (x: 0);

function olaMundo(mensagem: string) {
    
    return `Olá mundo ${mensagem};`
}

function exibirCoordenadas (pt: {x: number, y: number}): string {

    return `${pt.x} ${pt.y}`;
}

exibirCoordenadas({x:4, y:6});

function exibirNome(obj: {nome:string, sobrenome?:string}):string {

    let mensagem = "";

    if (obj.sobrenome == undefined) {
        mensagem = `Seu nome é ${obj.nome}`;
    }
    else {
        mensagem = `Seu nome é ${obj.nome} e o sobrenome é ${obj.sobrenome}`;
    }

    return mensagem;
}

exibirNome({nome: 'Pedro'});
exibirNome({nome: 'Pedro', sobrenome: "Rodrigues"});

function exibirIds(id: number | string) {

    let mensagem = '';

    if (typeof id == 'number') {
        mensagem = 'O seu Id é numérico é ' + id.toString();
    }
    else {
        mensagem = id.toUpperCase();
    }

    return mensagem;
}

exibirIds(3);
exibirIds('345');

interface Ponto {
    x: number;
    y: number;
}

function imprimirPonto(p: Ponto) {

    return `O seu ponto é ${p.x} ${p.y}`;
}

imprimirPonto({x:3, y:4});

function imprimirTexto (texto: string, alinhamento: 'left' | 'right' | 'center') {

}

imprimirTexto('meu texto', 'left');

var teste = null;
console.log(teste);

var teste2;
console.log(teste2);

function vivendoPerigosamente (x?: number | null) {
    
    console.log(x?.toFixed());
}

vivendoPerigosamente();

function fazerAlgo(lista: Array<string>){

}

function fazerAlgoTambem(lista: string[]) {

}

fazerAlgo(new Array('Hello', 'World'));

fazerAlgoTambem(['Hello', 'World']);

class Point {
    x: number = 0;
    y: number = 0;
}

let p = new Point();
    p.x = 4;
    p.y = 4;

    console.log(`${p.x}, ${p.y}`);

    class BoasVindas {
        mensagem: string;

        constructor() {
            this.mensagem = 'Bem-vindo!'
        }
    }

    let m = new BoasVindas();

    console.log(m.mensagem);

    class Saudacoes {
        readonly mensagem: string;

        constructor() {
            this.mensagem = 'Muito bem-vindoo!';
        }

        dizerOla() {
            console.log(this.mensagem)
        }
    }

    let s = new Saudacoes();

    class C {
        private _length = 0;

        sum: number = 0;

        get length(): number {
            if (this.length > 0)
                return 100;
            
            else
                return this._length;
        }

        set length(value: number) {
            if (value > 10)
                this._length = value;
        }
    }

    let c = new C();

    c.length = 100;

    console.log(c.length);

    interface Pingavel {
        ping(): void
        value: number
    }

    class Sonar implements Pingavel {
        ping(): void {
            console.log('ping');
        }

        value: number = 3;
    }

    class Ball implements Pingavel{
        ping(): void {
            
        }

        value: number = 4;
    }

    let sonar = new Sonar();

    sonar.ping();

    class Animal {
        protected andar() {
            console.log('Animal andando')
        }

        constructor() {
            this.andar();
        }
    }

    class Cachorro extends Animal {
        private latir() {
            console.log('au au!')
        }

        constructor() {
            super();
            this.latir;
        }
    }

    let viraLata = new Cachorro();

    helloWorld();

    let r = new RandomNumbers();

    console.log(pi);