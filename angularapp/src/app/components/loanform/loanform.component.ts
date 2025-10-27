import { ChangeDetectorRef, Component, Injectable, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from 'src/app/services/loan.service';
import { LoanApplication } from 'src/app/models/loanapplication.model';
import { HttpClient } from '@angular/common/http';
import { AuthService } from 'src/app/services/auth.service';
import { HttpHeaders } from '@angular/common/http';
import { UsernavComponent } from '../usernav/usernav.component';
import { ReactiveFormsModule } from '@angular/forms';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { AbstractControl, ValidationErrors } from '@angular/forms'


export function noWhitespaceValidator(control: AbstractControl): ValidationErrors | null {
  const isWhitespace = (control.value || '').trim().length === 0;
  const isValid = !isWhitespace;
  return isValid ? null : { whitespace: true };
}


@Injectable({
  providedIn: 'root'
})


@Component({
  selector: 'app-loanform',
  templateUrl: './loanform.component.html',
  styleUrls: ['./loanform.component.css']
})
export class LoanformComponent implements OnInit {

  loanForm!: FormGroup;
  showSuccessPopup = false;
  errorMessage: string = '';
  loanData: LoanApplication;
  file: string = '';

  constructor(
    private fb: FormBuilder,
    private loanService: LoanService,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    this.loanData = {
      loanApplicationId: 0,
      userId: 0,
      loanId: 0,
      submissionDate: '',
      farmLocation: '',
      farmerAddress: '',
      farmSizeInAcres: 0,
      farmPurpose: '',
      file: ''
    };
  }
  isWhitespaceOnly : boolean = false;


isOnlyWhitespace(text: string): boolean {
  return !text || text.trim().length === 0;
}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.loanData.loanId = +params['loanId'];
    });

    const userId = localStorage.getItem('userId');
    this.loanData.userId = userId ? Number(userId) : 0;

    const now = new Date();
    this.loanData.submissionDate = now.toISOString();

    this.loanForm = this.fb.group({
    
 farmLocation: ['', [Validators.required, noWhitespaceValidator]],
 farmerAddress: ['', [Validators.required, noWhitespaceValidator]],
 farmSizeInAcres: ['', [Validators.required]],
 farmPurpose: ['', [Validators.required, noWhitespaceValidator]],

      file: ['']
    });
  }
  selectedFile: File | null = null;

  public apiUrl = environment.apiUrl;
  fileError: string = '';

  async onSubmit() {
    // const imageUrl = await this.uploadImage();
    // this.loanData.file=imageUrl;
    if (this.loanForm.invalid) return;

    const formValues = this.loanForm.value;
    this.loanData = { ...this.loanData, ...formValues };
    this.loanData.file = this.file;
    console.log('Loan Data:', this.loanData);

    this.loanService.addLoanApplication(this.loanData).subscribe({
      next: () => {
        console.log('Loan application submitted successfully');
        this.showSuccessPopup = true;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Submission failed', error);
        this.errorMessage = error.error.message || 'Failed to submit the loan application. Please try again.';
      }
    });
  }
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.file = reader.result as string;
        console.log('Base64 String:', this.file);
      };
      reader.readAsDataURL(file); // Converts to Base64
    }
  }

  viewImage() {
    Swal.fire({
      title: 'Proof Document',
      imageUrl: this.file,
      imageWidth: 300,
      imageHeight: 200,
      imageAlt: 'Custom image',
      confirmButtonText: 'Close'
    });

  }

  closePopup(): void {
    this.showSuccessPopup = false;
    this.router.navigate(['/userviewloan']);
  }

  goBack(): void {
    this.router.navigate(['/userviewloan']);
  }
}
