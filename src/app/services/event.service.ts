import { inject, Injectable, Signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreatedEventsProfile } from '../models/event/created-events-profile';
import { EditEvent } from '../models/event/edit-event';
import { CreateEvent } from '../models/event/create-event';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private apiUrl = 'http://localhost:8080/events';
  private baseUrl = 'http://localhost:8080';

  private http = inject(HttpClient);

  //events/add-event
  addEvent(event: CreateEvent): Observable<Event> {
    return this.http.post<Event>(`${this.apiUrl}/add-event`, event);
  }

  getAllEvents<T>() {
    return httpResource<T[]>(() => this.apiUrl);
  }

  //events/id
  getMyCreatedEvents() {
    return httpResource<CreatedEventsProfile[]>(() => `${this.apiUrl}/my-events`);
  }

  //pak vsichko
  getEventById<T>(id: Signal<string | undefined>) {
    return httpResource<T>(() => {
      const eventId = id();

      return eventId ? `${this.apiUrl}/${eventId}` : undefined;
    });
  }

  //tuk shte ni trqbva event s vsichko
  //id name description,startdate,enddate,venue,location,price,totalseats,availableseats
  //creator,canbook,caneditdelete
  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }
  //id name description,startdate,enddate,venue,location,price,totalseats,availableseats
  updateEvent(id: string, event: EditEvent): Observable<Event> {
    return this.http.put<Event>(`${this.apiUrl}/${id}`, event);
  }

  deleteEvent(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  generateDescription(title: string): Observable<{ description: string }> {
    return this.http.get<{ description: string }>(`${this.baseUrl}/ai/description`, {
      params: { title },
    });
  }
}
