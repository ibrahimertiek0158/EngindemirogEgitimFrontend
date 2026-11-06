import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Product } from 'src/app/models/product';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { FavoriteService } from 'src/app/services/favorite.service';
import { ProductService } from 'src/app/services/product.service';
import { FilterModel } from '../filter/filter.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  dataLoaded = false;
  currentFilter: FilterModel | null = null;
  favoriteProductIds: Set<number> = new Set<number>();
  userId: number = 0;

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private cartService: CartService,
    private favoriteService: FavoriteService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.getUserId();

    // Kullanıcı giriş yapmışsa favorilerini backend'den yükle
    if (this.userId > 0) {
      this.loadFavorites();
    }

    this.activatedRoute.params.subscribe((params) => {
      if (params.categoryId) {
        this.getProductsByCategory(params.categoryId);
      } else {
        this.getProducts();
      }
    });
  }

  // Backend'den kullanıcının favorilediği ürün ID'lerini çeker
  loadFavorites(): void {
    this.favoriteService.getFavorites(this.userId).subscribe({
      next: (response) => {
        if (response.data) {
          this.favoriteProductIds = new Set(response.data);
        }
      },
      error: (err) => {
        console.error('Favoriler yüklenirken hata oluştu:', err);
      }
    });
  }

  getProducts(): void {
    this.productService.getProducts().subscribe((response) => {
      this.products = response.data;
      this.filteredProducts = [...this.products];
      this.dataLoaded = true;
      if (this.currentFilter) {
        this.applyFilterLogic();
      }
    });
  }

  getProductsByCategory(categoryId: number): void {
    this.productService.getProductsByCategory(categoryId).subscribe((response) => {
      this.products = response.data;
      this.filteredProducts = [...this.products];
      this.dataLoaded = true;
      if (this.currentFilter) {
        this.applyFilterLogic();
      }
    });
  }

  onFilterApplied(filter: FilterModel): void {
    this.currentFilter = filter;
    this.applyFilterLogic();
  }

  applyFilterLogic(): void {
    if (!this.products || this.products.length === 0) {
      this.filteredProducts = [];
      return;
    }

    let result = [...this.products];
    const filter = this.currentFilter;

    if (!filter) {
      this.filteredProducts = result;
      return;
    }

    // 1. Kategori Filtresi
    if (filter.categoryId && filter.categoryId !== 0) {
      result = result.filter((p) => p.categoryId === Number(filter.categoryId));
    }

    // 2. Metin / Arama Filtresi
    if (filter.filterText && filter.filterText.trim() !== '') {
      const search = filter.filterText.trim().toLowerCase();
      result = result.filter((p) =>
        p.productName.toLowerCase().includes(search)
      );
    }

    // 3. Minimum Fiyat
    if (filter.minPrice !== null && filter.minPrice !== undefined && filter.minPrice !== ('' as any)) {
      result = result.filter((p) => p.unitPrice >= Number(filter.minPrice));
    }

    // 4. Maksimum Fiyat
    if (filter.maxPrice !== null && filter.maxPrice !== undefined && filter.maxPrice !== ('' as any)) {
      result = result.filter((p) => p.unitPrice <= Number(filter.maxPrice));
    }

    // 5. Stok Durumu
    if (filter.inStockOnly) {
      result = result.filter((p) => p.unitsInStock > 0);
    }

    // 6. Fiyat Sıralaması
    if (filter.sortOrder === 'priceAsc') {
      result.sort((a, b) => a.unitPrice - b.unitPrice);
    } else if (filter.sortOrder === 'priceDesc') {
      result.sort((a, b) => b.unitPrice - a.unitPrice);
    }

    this.filteredProducts = result;
  }

  // Kalp aktif mi kontrolü
  isFavorite(productId: number): boolean {
    return this.favoriteProductIds.has(productId);
  }

  // Kalbe tıklandığında backend'e kaydeder / siler
  toggleFavorite(product: Product): void {
    if (!this.userId || this.userId === 0) {
      this.toastrService.warning(
        'Favorilere eklemek için lütfen giriş yapınız.',
        'Giriş Gerekli'
      );
      return;
    }

    if (this.favoriteProductIds.has(product.productId)) {
      // Favorilerden Çıkar (Backend DELETE)
      this.favoriteService.delete(this.userId, product.productId).subscribe({
        next: (response) => {
          this.favoriteProductIds.delete(product.productId);
          this.toastrService.info(response.message || 'Favorilerden çıkarıldı', product.productName);
        },
        error: (err) => {
          this.toastrService.error('Favori silinirken hata oluştu');
          console.error(err);
        }
      });
    } else {
      // Favorilere Ekle (Backend ADD)
      this.favoriteService.add({ userId: this.userId, productId: product.productId }).subscribe({
        next: (response) => {
          this.favoriteProductIds.add(product.productId);
          this.toastrService.success(response.message || 'Favorilere eklendi ❤️', product.productName);
        },
        error: (err) => {
          this.toastrService.error('Favori eklenirken hata oluştu');
          console.error(err);
        }
      });
    }
  }

  addToCart(product: Product): void {
    if (product.productId === 0) {
      this.toastrService.error('Hata', 'Bu ürün sepete eklenemez');
    } else {
      this.toastrService.success('Sepete eklendi', product.productName);
      this.cartService.addToCart(product);
    }
  }
}
