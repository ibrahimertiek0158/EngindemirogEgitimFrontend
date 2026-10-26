import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { OperationClaim } from 'src/app/models/operationClaim';
import { User } from 'src/app/models/user';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {

  users: User[] = [];
  allClaims: OperationClaim[] = [];
  selectedUser: User | null = null;
  selectedClaimIds: number[] = [];
  isModalOpen: boolean = false;
  loading: boolean = false;

  constructor(
    private userService: UserService,
    private toastrService: ToastrService
  ) { }

  ngOnInit(): void {
    this.getUsers();
    this.getAllClaims();
  }

  getUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe(
      (response) => {
        this.users = response.data;
        this.loading = false;
      },
      (error) => {
        this.toastrService.error('Kullanıcılar yüklenirken bir hata oluştu.');
        this.loading = false;
      }
    );
  }

  getAllClaims(): void {
    this.userService.getAllClaims().subscribe(
      (response) => {
        this.allClaims = response.data;
      },
      (error) => {
        console.error('Roller alınamadı', error);
      }
    );
  }

  openRoleModal(user: User): void {
    this.selectedUser = user;
    this.selectedClaimIds = [];
    this.userService.getClaimsByUser(user.id).subscribe(
      (response) => {
        this.selectedClaimIds = response.data.map((c) => c.id);
        this.isModalOpen = true;
      },
      (error) => {
        this.toastrService.error('Kullanıcı rolleri alınamadı.');
      }
    );
  }

  closeRoleModal(): void {
    this.isModalOpen = false;
    this.selectedUser = null;
    this.selectedClaimIds = [];
  }

  isClaimSelected(claimId: number): boolean {
    return this.selectedClaimIds.includes(claimId);
  }

  onClaimToggle(claimId: number, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      if (!this.selectedClaimIds.includes(claimId)) {
        this.selectedClaimIds.push(claimId);
      }
    } else {
      this.selectedClaimIds = this.selectedClaimIds.filter((id) => id !== claimId);
    }
  }

  saveUserRoles(): void {
    if (!this.selectedUser) return;

    this.userService
      .updateUserClaims({
        userId: this.selectedUser.id,
        operationClaimIds: this.selectedClaimIds
      })
      .subscribe(
        (response) => {
          this.toastrService.success(response.message || 'Kullanıcı rolleri güncellendi.');
          this.closeRoleModal();
        },
        (errorResponse) => {
          if (errorResponse.error && errorResponse.error.message) {
            this.toastrService.error(errorResponse.error.message);
          } else {
            this.toastrService.error('Roller güncellenirken yetki veya sunucu hatası oluştu.');
          }
        }
      );
  }
}
