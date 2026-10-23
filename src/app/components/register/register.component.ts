import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private toastrService: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.createRegisterForm();
  }

  createRegisterForm() {
    this.registerForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  register() {
    if (this.registerForm.valid) {
      const registerModel = Object.assign({}, this.registerForm.value);

      this.authService.register(registerModel).subscribe(
        (response) => {
          this.toastrService.success(response.message || 'Kayıt başarılı!', 'Başarılı');
          if (response.data && response.data.token) {
            localStorage.setItem('token', response.data.token);
          }
          this.router.navigate(['/']);
        },
        (responseError) => {
          if (responseError.error?.Errors && responseError.error.Errors.length > 0) {
            for (let i = 0; i < responseError.error.Errors.length; i++) {
              this.toastrService.error(
                responseError.error.Errors[i].ErrorMessage,
                'Doğrulama hatası'
              );
            }
          } else {
            this.toastrService.error(
              responseError.error?.message || responseError.error || 'Kayıt işlemi başarısız',
              'Hata'
            );
          }
        }
      );
    } else {
      this.toastrService.warning('Lütfen formu eksiksiz doldurunuz.', 'Dikkat');
    }
  }

}
