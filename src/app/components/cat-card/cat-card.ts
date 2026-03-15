
import { Component, EventEmitter, Input, Output, inject } from '@angular/core'
import { MatCardModule } from '@angular/material/card'
import { MatButtonModule } from '@angular/material/button'
import { Cat } from '../../models/cat.model'
import { CatService } from '../../services/cat.service'
import { MatIcon } from '@angular/material/icon'
import { TitleStrategy } from '@angular/router'

@Component({
  selector: 'app-cat-card',
  imports: [MatCardModule, MatButtonModule, MatIcon],
  standalone: true,
  templateUrl: './cat-card.html',
  styleUrl: './cat-card.scss',
})
export class CatCard {
  @Input({ required: true }) cat!: Cat
  @Output() selectedCat = new EventEmitter<Cat>()
  @Output() sendMessage = new EventEmitter<{ message: string, type: string }>()
  service = inject(CatService)
  delete() {
    if (confirm("Are you sure want to delete")) {
      this.service.delete(this.cat.id!)
        .subscribe({
          next: () => {
            //  this.service.messageHandler()
            this.sendMessage.emit(
              {
                message: "deleted successfully...",
                type: "success"
              })
          },
          error: err => {
            this.sendMessage.emit(
              {
                message: err.error.message,
                type: "error"
              })
            console.log(err)
          }
        })
    }
  }
  edit() {
    window.scroll({ top: 0, behavior: "smooth" })
    this.selectedCat.emit({ ...this.cat })
    console.log(this.cat, "test")
  }
}
