import { Injectable } from '@angular/core';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  private courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      instructor: 'John Doe',
      price: 50,
      seats: 5,
      imageUrl: '/images/Angular.jpeg',
      catID: 1,
      categoryName: 'Programming',
    },
    {
      id: 2,
      title: 'Graphic Design Basics',
      instructor: 'Jane Smith',
      price: 40,
      seats: 10,
      imageUrl: '/images/Angular.jpeg',
      catID: 2,
      categoryName: 'Design',
    },
    {
      id: 3,
      title: 'Digital Marketing 101',
      instructor: 'Mike Johnson',
      price: 30,
      seats: 0,
      imageUrl: '/images/Angular.jpeg',
      catID: 3,
      categoryName: 'Marketing',
    },
    {
      id: 4,
      title: 'Business Strategy',
      instructor: 'Emily Davis',
      price: 60,
      seats: 2,
      imageUrl: '/images/Angular.jpeg',
      catID: 4,
      categoryName: 'Business',
    },
    {
      id: 5,
      title: 'Creative Writing Workshop',
      instructor: 'David Wilson',
      price: 20,
      seats: 15,
      imageUrl: '/images/Angular.jpeg',
      catID: 5,
      categoryName: 'Other',
    },
  ];

  getAllCourses(): Course[] {
    return this.courses;
  }

  getCoursesByCategory(catID: number): Course[] {
    if (catID === 0) {
      return this.courses;
    }
    return this.courses.filter((course) => course.catID === catID);
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find((course) => course.id === id);
  }

  addCourse(newCourse: Course) {
    const newId = this.courses.length > 0 ? Math.max(...this.courses.map((c) => c.id)) + 1 : 1;
    newCourse.id = newId;
    this.courses.push(newCourse);
  }
}
