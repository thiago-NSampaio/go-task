import { Component, inject } from '@angular/core';
import { HeaderComponent } from "./components/header/header.component";
import { MainContentComponent } from "./components/main-content/main-content.component";
import { ModalControllerService } from './services/modal-controller.service';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [HeaderComponent, MainContentComponent]
})
export class AppComponent {
  private readonly modalControllerService = inject(ModalControllerService);

  openModal(){
    this.modalControllerService.openEditTaskModal();
  }
}
