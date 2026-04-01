import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Courses } from '../courses/courses';
import { Category } from '../../models/category';
import { CategoriesService } from '../../services/categories-service';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule, Courses],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {

  categories : Category[] = [];
  constructor(private categoriesService: CategoriesService) {}

  ngOnInit() {
    this.categories = this.categoriesService.getAllCategories();
  }

  selectedCatId: number = 0;
  totalOrderPrice: number = 0;

  updateTotalPrice(price: number) {
    this.totalOrderPrice += price;
  }
}
