import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:5000/api/journal';

@Injectable({ providedIn: 'root' })
export class JournalService {
  constructor(private http: HttpClient) {}

  createEntry(content: string, mood: number): Observable<any> {
    return this.http.post(API, { content, mood });
  }

  getEntries(): Observable<any> {
    return this.http.get(API);
  }

  deleteEntry(id: string): Observable<any> {
    return this.http.delete(`${API}/${id}`);
  }
}
