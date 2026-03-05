import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Atelier } from '../models/atelier.interface';

@Injectable({
  providedIn: 'root'
})
export class AteliermannaijasserService {
  private apiUrl = 'http://localhost:3000/ateliers';

  constructor(private http: HttpClient) { }

  getAteliers(): Observable<Atelier[]> {
    return this.http.get<Atelier[]>(this.apiUrl);
  }

  getAtelierById(id: string): Observable<{ success: boolean; atelier: Atelier }> {
    return this.http.get<{ success: boolean; atelier: Atelier }>(`${this.apiUrl}/${id}`);
  }

  addAtelier(atelier: Atelier): Observable<{ success: boolean; message: string; id: number }> {
    return this.http.post<{ success: boolean; message: string; id: number }>(this.apiUrl, atelier);
  }

  updateAtelier(atelier: Atelier): Observable<{ success: boolean; message: string }> {
    return this.http.put<{ success: boolean; message: string }>(`${this.apiUrl}/${atelier.id}`, atelier);
  }

  deleteAtelier(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}/${id}`);
  }
}