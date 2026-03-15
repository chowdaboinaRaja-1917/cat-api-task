import { Injectable, signal } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Cat } from '../models/cat.model'
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class CatService {
  api = '/api'
  loading = signal(false)
  constructor(private http: HttpClient) { }
  loadCats() {
    return this.http.get<{ status_code: number, data: Cat[] }>(`${this.api}/list`)
      .pipe(map(res => res.data));
  }

  create(cat: Cat) {
    return this.http.post(
      '/api/create',
      JSON.stringify(cat.info),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  update(id: string, cat: Cat) {
    console.log(cat, "update test")
    return this.http.put(`/api/update?id=${id}`, cat.info, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  delete(id: string) {
    return this.http.delete(`${this.api}/delete?id=${id}`)
  }
  messageHandler(errorEl: HTMLDivElement) {
    if (errorEl) {
      window.scroll({ top: 0, behavior: "smooth" })
      errorEl.style.display = "block";
      setTimeout(() => {
        errorEl.style.transform = "translateY(0px)";
        errorEl.style.transition = "2s"
      }, 100)
      setTimeout(() => {
        errorEl.style.transform = "translateY(-200px)";
        errorEl.style.transition = "2s";
      }, 3000)
      setTimeout(() => {
        errorEl.style.display = "none"
      }, 4000)
    }
  }
}