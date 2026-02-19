package com.CodeWithProjects.employee.services;
import java.util.List;

import org.springframework.stereotype.Service;

import com.CodeWithProjects.employee.entity.Employee;
import com.CodeWithProjects.employee.repository.EmployeeRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    public final EmployeeRepository employeeRepository;

    public Employee postEmployee(Employee employee){

        return employeeRepository.save(employee);
    }

    public List<Employee> getAllEmployees(){
        return employeeRepository.findAll();
    }
}
