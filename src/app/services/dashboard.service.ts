import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:5000/api';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private http: HttpClient) {}

  getSummary(): Observable<any> {
    return this.http.get(`${API}/dashboard/summary`);
  }

  downloadReport() {
    const token = localStorage.getItem('mp_token');
    fetch(`${API}/report/download`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'mindpulse_report.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
      });
  }
}
