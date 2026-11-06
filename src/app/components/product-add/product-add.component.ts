import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Category } from 'src/app/models/category';
import { CategoryService } from 'src/app/services/category.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit {
  productAddForm: FormGroup;
  categories: Category[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private toastrService: ToastrService
  ) {}

  ngOnInit(): void {
    this.createProductAddForm();
    this.getCategories();
  }

  createProductAddForm(): void {
    this.productAddForm = this.formBuilder.group({
      productName: ['', Validators.required],
      unitPrice: ['', Validators.required],
      unitsInStock: ['', Validators.required],
      categoryId: ['', Validators.required]
    });
  }

  getCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data;
      },
      error: (err) => {
        this.toastrService.error('Kategoriler yüklenemedi', 'Hata');
      }
    });
  }

  openAddCategoryModal(): void {
    const categoryName = prompt('Eklemek istediğiniz yeni kategori adını giriniz:');
    if (categoryName && categoryName.trim() !== '') {
      this.toastrService.info(`"${categoryName}" kategorisi için işlem başlatıldı.`, 'Bilgi');
    }
  }

  add(): void {
    if (this.productAddForm.valid) {
      const productModel = Object.assign({}, this.productAddForm.value);
      productModel.categoryId = Number(productModel.categoryId);

      this.productService.add(productModel).subscribe({
        next: (response) => {
          this.toastrService.success(response.message, 'Başarılı');
          this.productAddForm.reset();
        },
        error: (responseError) => {
          if (responseError.error?.Errors?.length > 0) {
            for (let i = 0; i < responseError.error.Errors.length; i++) {
              this.toastrService.error(
                responseError.error.Errors[i].ErrorMessage,
                'Doğrulama hatası'
              );
            }
          } else {
            this.toastrService.error(
              responseError.error?.message || 'Ürün eklenemedi',
              'Hata'
            );
          }
        }
      });
    } else {
      this.toastrService.error('Formunuz eksik, lütfen tüm alanları doldurunuz.', 'Dikkat');
    }
  }
}
