import { Injectable } from '@angular/core';
import { Category } from '../models/category';


@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private categories: Category[] = [
    { id: 1, name: 'Programming' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Business' },
    { id: 5, name: 'Other' },
  ];

  getAllCategories(): Category[] {
    return this.categories;
  }
}
