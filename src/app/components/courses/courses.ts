import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/course';
import { AppDisableAfterClick } from '../../directives/app-disable-after-click';
import { DiscountPipe } from '../../pipes/discount-pipe';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, AppDisableAfterClick, DiscountPipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  selectedCategory: string = 'All';
  courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      instructor: 'John Doe',
      price: 50,
      seats: 5,
      imageUrl: '/images/Angular.jpeg',
      catID: 1,
      category: 'Programming'
    },
    {
      id: 2,
      title: 'Graphic Design Basics',
      instructor: 'Jane Smith',
      price: 40,
      seats: 10,
      imageUrl: '/images/Angular.jpeg',
      catID: 2,
      category: 'Design'
    },
    {
      id: 3,
      title: 'Digital Marketing 101',
      instructor: 'Mike Johnson',
      price: 30,
      seats: 0,
      imageUrl: '/images/Angular.jpeg',
      catID: 3,
      category: 'Marketing'
    },
    {
      id: 4,
      title: 'Business Strategy',
      instructor: 'Emily Davis',
      price: 60,
      seats: 2,
      imageUrl: '/images/Angular.jpeg',
      catID: 4,
      category: 'Business'
    },
    {
      id: 5,
      title: 'Creative Writing Workshop',
      instructor: 'David Wilson',
      price: 20,
      seats: 15,
      imageUrl: '/images/Angular.jpeg',
      catID: 5,
      category: 'Other'
    }
  ];

  get filteredCourses(): Course[] {
    if (this.selectedCategory === 'All') {
      return this.courses;
    }
    return this.courses.filter(course => course.category === this.selectedCategory);
  }

  register(course: Course) {
    if (course.seats > 0) {
      course.seats--;
    }
  }

}
