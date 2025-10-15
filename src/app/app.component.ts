import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AdminService } from './admin.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'admin-module';

  adminDetails: any = [];
  adminToUpdate = {
    id: null as any,
    department: "",
    teacher: "",
    designation: "",
    email: "",
    contact: "",
    experience: "",
    qualification: ""
  };

  constructor(private adminService: AdminService) {
    this.getAdminDetails();
  }

  // ✅ Register a new admin
  register(registerForm: NgForm) {
    this.adminService.registerAdmin(registerForm.value).subscribe(
      (resp: any) => {
        console.log('Admin Registered:', resp);
        registerForm.reset();
        this.getAdminDetails();
      },
      (err: any) => {
        console.error('Registration error:', err);
      }
    );
  }

  // ✅ Get all admin records
  getAdminDetails() {
    this.adminService.getAdmins().subscribe(
      (resp) => {
        console.log('Admin Data:', resp);
        this.adminDetails = resp;
      },
      (err) => {
        console.error('Fetching admins failed:', err);
      }
    );
  }

  // ✅ Delete an admin
  deleteAdmin(admin: any) {
    this.adminService.deleteAdmin(admin.id).subscribe(
      (resp) => {
        console.log('Admin Deleted:', resp);
        this.getAdminDetails();
      },
      (err) => {
        console.error('Deletion failed:', err);
      }
    );
  }

  // ✅ Edit existing admin (for modal)
  edit(admin: any) {
    this.adminToUpdate = { ...admin };
  }

  // ✅ Update admin details
  updateAdmin() {
    this.adminService.updateAdmin(this.adminToUpdate).subscribe(
      (resp) => {
        console.log('Admin Updated:', resp);
        this.getAdminDetails();
      },
      (err) => {
        console.error('Update failed:', err);
      }
    );
  } 
}
