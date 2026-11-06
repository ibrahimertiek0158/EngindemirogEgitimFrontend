import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartItem } from 'src/app/models/cartItem';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  paymentForm:FormGroup;
  cartItems: CartItem[] = [];
  isProcessing: boolean = false;
  months: string[] = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  years: number[] = [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];


  constructor(private formBuilder: FormBuilder,
    private productService: ProductService,
    private toastrService: ToastrService,
    private cartService:CartService,
    private router:Router,
  ) { }

  ngOnInit(): void {
    this.createPaymentForm();
    this.getCart();

  }

  createPaymentForm() {
    this.paymentForm = this.formBuilder.group({
      cardHolderName:['', [Validators.required, Validators.minLength(3)]],
      cardNumber:['',[Validators.required,Validators.pattern('^[0-9]{16}$')]],
      expireMonth:['',[Validators.required]],
      expireYear:['',[Validators.required]],
      cvv:['',[Validators.required,Validators.pattern('^[0-9]{3}$')]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city:['',[Validators.required]]
    });
  } 

  getCart(){
    this.cartItems = this.cartService.list();
  }

  getTotalPrice():number{
    return this.cartItems.reduce((acc,item)=>acc + (item.product.unitPrice * item.quantity), 0);
  }

  getTotalPriceWithVat(vatRate: number): number {
    const totalPrice = this.getTotalPrice();
    return totalPrice + (totalPrice * vatRate / 100);
  }

  pay() {
  // 1. Sepet kontrolü
  if (this.cartItems.length === 0) {
    this.toastrService.warning('Sepetiniz boş, ödeme yapılamaz.', 'Uyarı');
    return;
  }
  // 2. Form geçerlilik kontrolü
  if (this.paymentForm.valid) {
    this.isProcessing = true; 
    setTimeout(() => {
      this.isProcessing = false;
      this.cartService.clearCart(); 
      this.toastrService.success('Ödemeniz başarıyla alındı! Siparişiniz hazırlanıyor.', 'Tebrikler');
      this.router.navigate(['/products']);
    }, 2000);
  } else {
    this.toastrService.error('Lütfen formdaki tüm alanları eksiksiz ve doğru doldurunuz.', 'Hata');
  }
}


  

}
