import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/course';
import { Category } from '../../models/category';
import { CoursesService } from '../../services/courses-service';
import { CategoriesService } from '../../services/categories-service';
import { Router } from '@angular/router';
import { ApiCourses } from '../../services/api-courses';
import { ApiCategoriesService } from '../../services/api-categories-service';

@Component({
  selector: 'app-add-course',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-course.html',
  styleUrl: './add-course.css',
})
export class AddCourse implements OnInit {
  categories: Category[] = [];

  newCourse: Course = {
    id: 0,
    title: '',
    instructor: '',
    price: 0,
    seats: 0,
    imageUrl: '/images/Angular.jpeg',
    catID: 0,
    categoryName: '',
  };

  constructor(
    private apiCourses: ApiCourses,
    private apiCategoriesService: ApiCategoriesService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.apiCategoriesService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error fetching categories', err);
      },
    });
    // this.categories = this.categoriesService.getAllCategories();
  }

  onSubmit() {
    const selectedCategory = this.categories.find((cat) => cat.id === Number(this.newCourse.catID));
    if (selectedCategory) {
      this.newCourse.categoryName = selectedCategory.name;
    }

    this.newCourse.catID = Number(this.newCourse.catID);
    this.apiCourses.addNewCourse(this.newCourse).subscribe({
      next: (data) => {
        console.log('Course added successfully', data);
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        console.error('Error adding course', err);
      },
    });
  }
}
