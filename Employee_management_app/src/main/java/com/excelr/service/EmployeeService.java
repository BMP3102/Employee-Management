package com.excelr.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Employee;
import com.excelr.repo.EmployeeRepo;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepo employeeRepo;

    // for creating employee details
    public Employee addEmployee(Employee employee) {
        return employeeRepo.save(employee);
    }

    // to read all employee details
    public List<Employee> getAllEmployee() {
        return employeeRepo.findAll();
    }

    // to get/read individual employee
    public Optional<Employee> getEmpById(Integer id) {
        return employeeRepo.findById(id);
    }

    // to update the existing employee
    public Employee updateEmployee(Employee employee) {
        Optional<Employee> empId = employeeRepo.findById(employee.getId());
        if (empId.isPresent()) {
            Employee existing = empId.get();
            existing.setName(employee.getName());
            existing.setDepartment(employee.getDepartment());
            existing.setSalary(employee.getSalary());
            return employeeRepo.save(existing);
        }
        return null;   // employee with this id does not exist
    }

    // to delete an employee
    public Boolean deleteEmployeeById(Integer id) {
        if (employeeRepo.existsById(id)) {
            employeeRepo.deleteById(id);
            return true;
        }
        return false;   // no employee with this id
    }
}
