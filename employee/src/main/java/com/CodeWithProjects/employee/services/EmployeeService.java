package com.CodeWithProjects.employee.services;
import java.util.List;

import org.springframework.stereotype.Service;

import com.CodeWithProjects.employee.entity.Employee;
import com.CodeWithProjects.employee.repository.EmployeeRepository;

import jakarta.persistence.EntityNotFoundException;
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

    public void deleteEmployee(Long id){
        if(!employeeRepository.existsById(id)){
            throw new EntityNotFoundException("Employee not found with id: " + id);
        }
         employeeRepository.deleteById(id);
    }

    public Employee getEmployeeById(Long id){
        return employeeRepository.findById(id).orElse(null);
    }
   
}
