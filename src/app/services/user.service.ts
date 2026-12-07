import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EditProfileUser } from '../models/user/edit-profile-user';

import { User } from '../models/user/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/user';

  private http = inject(HttpClient);

  getProfile() {
    return httpResource<User>(() => `${this.apiUrl}/profile`);
  }

  getAllUsers(isAdmin: Signal<boolean>) {
    return httpResource<User[]>(() => (isAdmin() ? `${this.apiUrl}/all` : undefined));
  }

  updateProfile(user: EditProfileUser): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/user/profile/edit`, user);
  }

  toggleBlockUser(userId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/block/${userId}`, {});
  }
}
