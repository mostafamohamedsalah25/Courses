import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Courses } from '../courses/courses';
import { Category } from '../../models/category';
import { CategoriesService } from '../../services/categories-service';
import { Subscription } from 'rxjs';
import { ApiCategoriesService } from '../../services/api-categories-service';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule, Courses],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit, OnDestroy {

  categories : Category[] = [];
  selectedCatId: number = 0;
  totalOrderPrice: number = 0;

  private catsub!: Subscription;

  constructor(private apiCategoriesService: ApiCategoriesService) {}

  ngOnInit() {
    // this.categories = this.categoriesService.getAllCategories();
    this.catsub = this.apiCategoriesService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error("Error fetching categories", err);
      },
    });
  }


  updateTotalPrice(price: number) {
    this.totalOrderPrice += price;
  }
  ngOnDestroy() {
    if (this.catsub) {
      this.catsub.unsubscribe();
    }
  }
}
