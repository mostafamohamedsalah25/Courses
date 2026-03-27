import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/course';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
      price: 49.99,
      seats: 5,
      imageUrl: '/images/Angular.jpeg',
      catID: 1,
      category: 'Programming'
    },
    {
      id: 2,
      title: 'Graphic Design Basics',
      instructor: 'Jane Smith',
      price: 39.99,
      seats: 10,
      imageUrl: '/images/Angular.jpeg',
      catID: 2,
      category: 'Design'
    },
    {
      id: 3,
      title: 'Digital Marketing 101',
      instructor: 'Mike Johnson',
      price: 29.99,
      seats: 0,
      imageUrl: '/images/Angular.jpeg',
      catID: 3,
      category: 'Marketing'
    },
    {
      id: 4,
      title: 'Business Strategy',
      instructor: 'Emily Davis',
      price: 59.99,
      seats: 2,
      imageUrl: '/images/Angular.jpeg',
      catID: 4,
      category: 'Business'
    },
    {
      id: 5,
      title: 'Creative Writing Workshop',
      instructor: 'David Wilson',
      price: 19.99,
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
      alert(`You have registered for ${course.title}!`);
    }
  }

}
