import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Motivation } from 'src/app/Models/motivations/motivation';

@Injectable({
  providedIn: 'root',
})
export class MotivationsService {
  constructor(private http: HttpClient) { }
  getData() {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.get(
      'http://localhost:8000/api/motivation/get_motivations/',
      { headers }
    );
  }
  insertData(data: Motivation) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.post(
      'http://localhost:8000/api/motivation/add_motivation/',
      data,
      { headers }
    );
  }
  deleteData(id: any) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.delete(
      'http://localhost:8000/api/motivation/delete_motivation/' + id,
      { headers }
    );
  }
  updateData(id: number, data: any) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.put(
      'http://localhost:8000/api/motivation/update_motivation/' + id,
      data,
      { headers }
    );
  }
  getDataById(id: number) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.get(
      'http://localhost:8000/api/motivation/get_motivations/' + id,
      { headers }
    );
  }
  search(query: String) {
    const token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.http.get(
      'http://localhost:8000/api/motivation/searchMotivation/search?search=' +
      query,
      { headers }
    );
  }
}
