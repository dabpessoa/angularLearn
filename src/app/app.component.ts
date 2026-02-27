import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NewComponentComponent } from './components/new-component/new-component.component';
import { TemplateBindingComponent } from './components/template/template-binding/template-binding.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NewComponentComponent, TemplateBindingComponent],
    // templateUrl: './app.component.html',
    template: `
      <h1>Meu Primeiro Projeto 2025</h1>

      <app-new-component/>

      <app-template-binding/>

      <router-outlet></router-outlet>
  `,
    styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'meu-primeiro-projeto-latest';
}
