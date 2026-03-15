
import { Component, inject, effect, signal } from '@angular/core'
import { CatService } from '../../services/cat.service'
import { CatForm } from '../../components/cat-form/cat-form'
import { CatCard } from '../../components/cat-card/cat-card'
import { NgFor, NgIf } from '@angular/common'
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ErrorMsg } from '../../models/error.model'
import { Cat } from '../../models/cat.model'
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CatForm, CatCard, NgFor, MatProgressBarModule, NgIf],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  // loading:any
  service = inject(CatService)
  message!: ErrorMsg
  loading = this.service.loading
  cats:Cat[] = []
  ngOnInit() {
    console.log(this.loading)
    console.log(this.cats)
    this.loadList()
  }
  loadList() {
    this.loading.set(true);
    this.service.loadCats().subscribe({
        next: (res) => {
          console.log(res,"res")
          if (Array.isArray(res)) {
           this.cats = res
          } else {
            this.cats = []
          }
          this.loading.set(false)
          console.log(this.cats,"list")
        },
        error:err =>{
          window.scroll({top:0,behavior:"smooth"})
          const msg = {
            type:"",
            message:err.error.message
          }
          this.message = {...msg}
          this.loading.set(false);
        }
      })
  }
  selectedCat: any;

  select(cat: any) {
    this.selectedCat = cat;
    console.log(this.selectedCat, "testing")
  }
  messageHandler(msgObject: ErrorMsg) {
    this.message = msgObject
    if(msgObject.type=="success"){
      this.loadList()
    }
  }
}
