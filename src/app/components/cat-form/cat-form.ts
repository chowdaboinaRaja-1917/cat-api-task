import { Component, ElementRef, inject, Input, signal, ViewChild } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MatInputModule } from '@angular/material/input'
import { MatButtonModule } from '@angular/material/button'
import { MatFormFieldModule } from '@angular/material/form-field'
import { CatService } from '../../services/cat.service'
import { Cat } from '../../models/cat.model'
import { MatCardModule, } from '@angular/material/card'
import { FormGroupDirective } from '@angular/forms';
import { Errorsuccess } from "../errorsuccess/errorsuccess";
import { ErrorMsg } from '../../models/error.model'
@Component({
  selector: 'app-cat-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule,
    Errorsuccess
  ],

  templateUrl: './cat-form.html',
  styleUrl: './cat-form.scss'
})
export class CatForm {
  @Input() cat!: Cat;
  @Input() messageObj!: ErrorMsg;
  @ViewChild(FormGroupDirective) formDirective!: FormGroupDirective;
  message!: { type: string, message: string }
  isUpdate: boolean = false
  service = inject(CatService)
  fb = inject(FormBuilder)
  form = this.fb.nonNullable.group({
    name: ["", Validators.required],
    age: ["", [Validators.required, Validators.pattern('^[0-9]*$')]],
    description: ["", Validators.required]
  })
  onlyNumbers(event: KeyboardEvent) {

    const charCode = event.key;

    if (!/^[0-9]$/.test(charCode)) {
      event.preventDefault();
    }

  }
  ngOnChanges() {
    console.log(this.cat)
    if (this.cat) {
      this.isUpdate = true
      this.form.patchValue({
        name: this.cat.info.name,
        age: this.cat.info.age,
        description: this.cat.info.description
      });
    }
    if (this.messageObj) {
      this.message = this.messageObj
    }
  }
  submit() {
    const data = {
      info: this.form.value,
      id: this.cat?.id
    } as Cat
    const request = this.cat
      ? this.service.update(this.cat.id, data)
      : this.service.create(data);

    request.subscribe({
      next: (res) => {
        this.service.loadCats();
        // this.success.set("Created Successfullu")
        const msg = {
          message: "Created successfully!...",
          type: "success"
        }
        this.message = { ...msg }
        this.form.reset();
        this.isUpdate = false
      },
      error: (err) => {
        console.error(err);
        // this.error.set("Sorry we are facing API error...");
        const msg = {
          message: err.error.message,
          type: "error"
        }
        this.message = { ...msg }
        this.formDirective.resetForm();
        this.isUpdate = false

      }
    });
  }

}