import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course';
import { AppDisableAfterClick } from '../../directives/app-disable-after-click';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { ApiCourses } from '../../services/api-courses';
@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, AppDisableAfterClick, DiscountPipe, RouterLink],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnChanges, OnInit, OnDestroy {


  @Input() receivedCatId: number = 0;
  @Output() onCourseRegistered = new EventEmitter<number>();

  courses = signal<Course[]>([]);
  private courseSub!: Subscription;

  isLoading: boolean = true;
  constructor(private ApiCourses: ApiCourses) {}

  ngOnInit() {
    this.loadCourses();
    //  this.courses = this.coursesService.getCoursesByCategory(this.receivedCatId);
  }

  ngOnChanges() {
    this.loadCourses();
  }

  loadCourses() {
    if (this.courseSub) {
      this.courseSub.unsubscribe();
    }
    this.isLoading = true;

    this.courseSub = this.ApiCourses.getCoursesByCategory(this.receivedCatId).subscribe({
      next: (data) => {
        this.courses.set(data);
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error fetching courses", err);
        this.isLoading = false;
      },
    });
  }
  ngOnDestroy() {
    if (this.courseSub) {
      this.courseSub.unsubscribe();
    }
  }


  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;

      const finalPrice = course.price * 0.9;
      this.onCourseRegistered.emit(finalPrice);
    }
  }

}
