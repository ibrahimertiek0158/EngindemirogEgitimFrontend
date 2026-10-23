import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartItem } from 'src/app/models/cartItem';
import { Product } from 'src/app/models/product';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css'],
})
export class CartPageComponent implements OnInit {
  cartItems: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private toastrService: ToastrService,
  ) {}

  ngOnInit(): void {
    this.getCart();
  }

  getCart() {
    this.cartItems = this.cartService.list();
  }

  removeFromCart(product: Product) {
    this.cartService.removeFromCart(product);
    this.toastrService.error(
      'Silindi',
      product.productName + ' sepetten silindi.',
    );
  }
  getTotalPrice() {
    let total = 0;
    for (const cartItem of this.cartItems) {
      total += cartItem.product.unitPrice * cartItem.quantity;
    }
    return total;
  }
  getTotalPriceWithVat(rate: number) {
    let total = 0;
    for (const cartItem of this.cartItems) {
      total += cartItem.product.unitPrice * cartItem.quantity;
    }
    return total + (total * rate) / 100;
  }
  clearCart(){
    this.cartService.clearCart();
    this.toastrService.success('Sepet Temizlendi');
  }

}
