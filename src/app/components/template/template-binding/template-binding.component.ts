import { Component } from '@angular/core';

@Component({
    selector: 'app-template-binding',
    imports: [],
    templateUrl: './template-binding.component.html',
    styleUrl: './template-binding.component.scss'
})
export class TemplateBindingComponent {
    public nome: string = "Davi";
    public idade: number = 30;
    public isButtonDisabled: boolean = false;
    public isBigFontClassActive: boolean = true;

    constructor () {
        this.criarTimeoutParaMudarNome();
    }

    private criarTimeoutParaMudarNome() {
        setTimeout(() => {
            this.nome = "Diego Pessoa";
        }, 5000);
    }

    public sum(num1: number, num2: number) {
        return num1 + num2;
    }

    public doTheButtonClickJob() {
        alert("Você clicou no botão!");
    }

    public addAge() {
        this.idade++;
    }

    public keyShiftTTyped(event: Event) {
        const inputElement = event.target as HTMLInputElement;
        inputElement.value = "Testando o input automático.";
        event.preventDefault();
    }

    public log(event: Event) {
        console.log("The event is: ", event);
        console.log("Key: " + (event as unknown as KeyboardEvent).key);

        if ((event as unknown as KeyboardEvent).key === "Enter") {
            alert("Você apertou a tecla Enter!");          
        }

    }

    public showMousePosition(event: MouseEvent) {
        console.log({
            "clientX": event.clientX,
            "clientY": event.clientY,
        });
    }
}
