import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ListResponseModel } from '../models/listResponseModel';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  apiUrl = 'https://localhost:44314/api/categories/';

  constructor(private httpClient: HttpClient) {}

  getCategories(): Observable<ListResponseModel<Category>> {
    return this.httpClient.get<ListResponseModel<Category>>(this.apiUrl + 'getall');
  }

  add(category: Category): Observable<ListResponseModel<Category>> {
    return this.httpClient.post<ListResponseModel<Category>>(
      this.apiUrl + 'add',
      category
    );
  }
}
