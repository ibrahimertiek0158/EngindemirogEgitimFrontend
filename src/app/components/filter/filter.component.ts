import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Category } from 'src/app/models/category';
import { CategoryService } from 'src/app/services/category.service';

export interface FilterModel {
  filterText: string;
  categoryId: number;
  sortOrder: string; // 'priceAsc' | 'priceDesc' | ''
  minPrice?: number | null;
  maxPrice?: number | null;
  inStockOnly: boolean;
}

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css']
})
export class FilterComponent implements OnInit {
  @Output() filterChanged = new EventEmitter<FilterModel>();

  categories: Category[] = [];

  filterText: string = '';
  selectedCategoryId: number = 0;
  sortOrder: string = '';
  minPrice?: number | null = null;
  maxPrice?: number | null = null;
  inStockOnly: boolean = false;

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {
    this.categoryService.getCategories().subscribe((response) => {
      this.categories = response.data;
    });
  }

  onFilterChanged(): void {
    this.filterChanged.emit({
      filterText: this.filterText,
      categoryId: Number(this.selectedCategoryId) || 0,
      sortOrder: this.sortOrder,
      minPrice: this.minPrice !== null && this.minPrice !== undefined && (this.minPrice as any) !== '' ? Number(this.minPrice) : null,
      maxPrice: this.maxPrice !== null && this.maxPrice !== undefined && (this.maxPrice as any) !== '' ? Number(this.maxPrice) : null,
      inStockOnly: this.inStockOnly
    });
  }

  clearAllFilters(): void {
    this.filterText = '';
    this.selectedCategoryId = 0;
    this.sortOrder = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.inStockOnly = false;
    this.onFilterChanged();
  }
}
