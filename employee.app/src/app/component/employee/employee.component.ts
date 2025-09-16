import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../Model/employee';
import { EmployeeService } from '../../Services/employee.service';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {
  @ViewChild('myModal') modal: ElementRef | undefined;
  employeeForm: FormGroup = new FormGroup({})
  employeeList: Employee[] = [];

  formValue: any;
  employeeService = inject(EmployeeService)
  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.setFormState();
    this.getEmployee();
  }
  openModal() {
    const prodModal = document.getElementById('myModal');
    if (prodModal != null) {
      prodModal.style.display = 'block';
    }
  }

  closeModal() {
    this.setFormState();
    if (this.modal != null) {
      this.modal.nativeElement.style.display = 'none';
    }
  }

  setFormState() {
    this.employeeForm = this.fb.group({
      employeeId: [0],
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required]],
      contantNo: ['', [Validators.required]],
      city: ['', [Validators.required]],
      address: ['', [Validators.required]]
    })
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      alert("Please fill the all records");
      this.employeeForm.markAllAsTouched();
      return;
    }
    const payload = this.employeeForm.value as Employee;

    // If we have an id (> 0), do UPDATE; otherwise, CREATE
    if (payload.employeeId && payload.employeeId !== 0) {
      this.employeeService.updateEmployee(payload).subscribe({
        next: () => {
          alert('Employee updated successfully');
          this.getEmployee();
          this.closeModal();
        },
        error: (err) => {
          console.error(err);
          alert('Failed to update employee');
        }
      });
    } else {
      this.employeeService.addEmployee(payload).subscribe({
        next: () => {
          alert('Employee added successfully');
          this.getEmployee();
          this.closeModal();
        },
        error: (err) => {
          console.error(err);
          alert('Failed to add employee');
        }
      });
    }
  }

  getEmployee() {
    this.employeeService.getAllEmployee().subscribe((res) => {
      this.employeeList = res;
    })
  }

  onUpdate(employee: Employee) {
    this.openModal();
    this.employeeForm.patchValue(employee);
  }

  onDelete(id: number) {
    this.employeeService.deleteEmployee(id).subscribe((res) => {
      alert("Employee Delete Successfully");
      this.getEmployee();
    })
  }
}
