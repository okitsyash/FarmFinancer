import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

// Assuming you have a LoanService that provides the loans

import { LoanService } from 'src/app/services/loan.service';

// Assuming you have a Loan model

import { Loan } from 'src/app/models/loan.model';

@Component({

  selector: 'app-view-loans',

  templateUrl: './userviewloan.component.html',

  styleUrls: ['./userviewloan.component.css']

})

export class UserviewloanComponent implements OnInit {

  allLoans: Loan[] = []; // This will hold all loans from the service

  filteredLoans: Loan[] = []; // This will hold the loans to be displayed

  searchTerm: string = '';
  isLoading : boolean = true;
  constructor(

    private loanService: LoanService, 
  
    private router: Router

  ) { }

  ngOnInit(): void {

    // Fetch all loans when the component loads

    this.loanService.getAllLoans().subscribe(loans => {

      this.allLoans = loans;

      this.filteredLoans = loans; // Initially, display all loans

      this.isLoading=false;

    });

  }

  // New method to filter loans based on the search term

  filterLoans(): void {

    if (!this.searchTerm) {

      this.filteredLoans = this.allLoans; // If search is empty, show all

      return;

    }

    // Filter by loanType or description, case-insensitive

    this.filteredLoans = this.allLoans.filter(loan => 

      loan.loanType.toLowerCase().includes(this.searchTerm.toLowerCase()) ||

      loan.description.toLowerCase().includes(this.searchTerm.toLowerCase())

    );

  }

  // Your existing method to handle application

  applyForLoan(loanId: number): void {

    this.router.navigate([`loanform/${loanId}`]);

    console.log(`Applying for loan with ID: ${loanId}`);

  }

}
 