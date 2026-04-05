import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root',
})
export class ApiCourses {
  private httpClient = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/Course`;

  getAllCourses(): Observable<Course[]> {
    return this.httpClient.get<Course[]>(this.apiUrl);
  }

  getCourseById(id: string): Observable<Course> {
    return this.httpClient.get<Course>(`${this.apiUrl}/${id}`);
  }

  getCoursesByCategory(catID: number): Observable<Course[]> {
    if (catID === 0) {
      return this.httpClient.get<Course[]>(this.apiUrl);
    }
    return this.httpClient.get<Course[]>(`${this.apiUrl}?catID=${catID}`);
  }

  addNewCourse(newCourse: Course): Observable<Course> {
    return this.httpClient.post<Course>(this.apiUrl, newCourse);
  }


}
