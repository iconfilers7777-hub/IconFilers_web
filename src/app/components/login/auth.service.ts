import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: any;
  token?: string;
  message?: string;
  success?: boolean;
}

/** Swagger: POST /api/Clients/signup (ClientSignUpDTO). */
export interface ClientSignUpRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  alternatePhoneNumber: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authBase = environment.authApiUrl;

  constructor(private http: HttpClient) {}

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authBase}/login`, payload);
  }

  /**
   * Public website sign-ups are CLIENTS. Uses the same endpoint as the admin "New Client" form.
   * (Previously Auth/register with role "User", which created TEAM accounts.)
   */
  signupClient(payload: ClientSignUpRequest): Observable<any> {
    return this.http.post(`${environment.apiBaseUrl}/Clients/signup`, payload);
  }

  resetPassword(payload: { email: string; newPassword: string }) {
    return this.http.post(`${this.authBase}/reset-password`, payload);
  }
}
