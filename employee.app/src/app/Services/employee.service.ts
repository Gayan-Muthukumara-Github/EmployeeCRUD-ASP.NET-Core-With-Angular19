import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Employee } from '../Model/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private apiUrl = 'https://localhost:7229/api/Employees';
  constructor() {}
  http = inject(HttpClient)
  
  getAllEmployee(){
    return this.http.get<Employee[]>(this.apiUrl)
  }

  addEmployee(data:any){
    return this.http.post(this.apiUrl, data)
  }

  updateEmployee(employee: Employee){
    return this.http.put(`${this.apiUrl}/${employee.employeeId}`, employee)
  }

  deleteEmployee(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
