import { Component, ElementRef, inject, Input, signal, ViewChild } from '@angular/core';
import { CatService } from '../../services/cat.service';
import { ErrorMsg } from '../../models/error.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-errorsuccess',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './errorsuccess.html',
  styleUrl: './errorsuccess.scss',
})
export class Errorsuccess {
  service = inject(CatService)
  @Input() message!: ErrorMsg
  @ViewChild("errorMessage") errorElement!: ElementRef<HTMLDivElement>;
  // @ViewChild("successMessage") successElement! : ElementRef<HTMLDivElement>;
  ngOnChanges() {
    const element = this.errorElement?.nativeElement
    this.service.messageHandler(element)
    console.log(this.message, "msg")
  }
}
