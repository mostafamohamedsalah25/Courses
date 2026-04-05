import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course } from '../../models/course';
import { ApiCourses } from '../../services/api-courses';


@Component({
  selector: 'app-course-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails implements OnInit {
  course: Course | null = null;
  isLoading: boolean = true;

  private activatedRoute = inject(ActivatedRoute);
  private apiCourses = inject(ApiCourses);

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      const id = params['id'];
      this.apiCourses.getCourseById(id).subscribe({
        next: (data) => {
          this.course = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error fetching course details', err);
          this.isLoading = false;
        },
      });
    });
  }
}
