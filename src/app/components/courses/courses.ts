import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course';
import { AppDisableAfterClick } from '../../directives/app-disable-after-click';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { CoursesService } from '../../services/courses-service';
@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, AppDisableAfterClick, DiscountPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnChanges, OnInit {
  
  
  @Input() receivedCatId: number = 0;
  @Output() onCourseRegistered = new EventEmitter<number>();
  
  courses: Course[] = [];
  constructor(private coursesService: CoursesService) {}

  ngOnInit() {
     this.courses = this.coursesService.getCoursesByCategory(this.receivedCatId);
  }
  
  ngOnChanges() {
    this.courses = this.coursesService.getCoursesByCategory(this.receivedCatId);
  }


  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
      
      const finalPrice = course.price * 0.9;
      this.onCourseRegistered.emit(finalPrice);
    }
  }

}
