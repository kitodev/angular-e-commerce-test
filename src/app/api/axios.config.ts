import { Injectable } from '@angular/core';
import axios, { AxiosInstance } from 'axios';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private axios: AxiosInstance;

  constructor() {
    this.axios = axios.create({
      baseURL: 'https://63c10327716562671870f959.mockapi.io',
      timeout: 5000,
    });

    // Interceptorok, ha kell
    this.axios.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string) {
    const res = await this.axios.get<T>(url);
    return res.data;
  }

  async post<T>(url: string, data: any) {
    const res = await this.axios.post<T>(url, data);
    return res.data;
  }

  async put<T>(url: string, data: any) {
    const res = await this.axios.put<T>(url, data);
    return res.data;
  }

  async delete<T>(url: string) {
    const res = await this.axios.delete<T>(url);
    return res.data;
  }
}
