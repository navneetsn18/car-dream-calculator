/**
 * Loan calculation library implementing the 30-5-15 rule
 * 30% down payment, 5 years optimal tenure, 15% max EMI-to-salary ratio
 */

export interface LoanInputs {
  carPrice: number;
  monthlySalary: number;
  interestRate: number;
  loanTenure: number;
  downPaymentPercentage?: number;
  maxEmiToSalaryRatio?: number;
}

export interface LoanCalculationResult {
  downPayment: number;
  loanAmount: number;
  emi: number;
  totalPayable: number;
  totalInterest: number;
  maxAffordableEmi: number;
  isAffordable: boolean;
  numberOfMonths: number;
  monthlyInterestRate: number;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validates loan calculation inputs
 */
export function validateLoanInputs(inputs: LoanInputs): ValidationResult {
  const errors: string[] = [];

  // Check for negative or zero values
  if (inputs.carPrice <= 0) {
    errors.push('Car price must be greater than 0');
  }

  if (inputs.monthlySalary < 0) {
    errors.push('Monthly salary cannot be negative');
  }

  if (inputs.interestRate < 0) {
    errors.push('Interest rate cannot be negative');
  }

  if (inputs.loanTenure <= 0) {
    errors.push('Loan tenure must be greater than 0');
  }

  // Check for reasonable upper bounds
  if (inputs.carPrice > 100000000) { // 10 crores
    errors.push('Car price seems unreasonably high');
  }

  if (inputs.interestRate > 50) {
    errors.push('Interest rate seems unreasonably high (above 50%)');
  }

  if (inputs.loanTenure > 10) {
    errors.push('Loan tenure should not exceed 10 years for vehicles');
  }

  // Check optional parameters
  const downPaymentPercentage = inputs.downPaymentPercentage ?? 0.3;
  if (downPaymentPercentage < 0 || downPaymentPercentage >= 1) {
    errors.push('Down payment percentage must be between 0 and 1 (exclusive)');
  }

  const maxEmiToSalaryRatio = inputs.maxEmiToSalaryRatio ?? 0.15;
  if (maxEmiToSalaryRatio < 0 || maxEmiToSalaryRatio > 1) {
    errors.push('EMI to salary ratio must be between 0 and 1');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Calculates monthly EMI using the standard loan formula
 * EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
 * Where: P = Principal, r = Monthly interest rate, n = Number of months
 */
export function calculateEMI(
  principal: number,
  annualInterestRate: number,
  tenureInYears: number
): number {
  // Handle edge cases
  if (principal <= 0 || tenureInYears <= 0) {
    return 0;
  }

  // If interest rate is 0, EMI is simply principal divided by months
  if (annualInterestRate === 0) {
    return principal / (tenureInYears * 12);
  }

  const monthlyInterestRate = annualInterestRate / 100 / 12;
  const numberOfMonths = tenureInYears * 12;

  // EMI formula
  const emi = (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
    (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);

  return Math.round(emi);
}

/**
 * Calculates maximum affordable car price based on salary and EMI constraints
 */
export function calculateMaxAffordableCarPrice(
  monthlySalary: number,
  interestRate: number,
  loanTenure: number,
  downPaymentPercentage: number = 0.3,
  maxEmiToSalaryRatio: number = 0.15
): number {
  if (monthlySalary <= 0) {
    return 0;
  }

  const maxAffordableEmi = monthlySalary * maxEmiToSalaryRatio;
  
  // If interest rate is 0
  if (interestRate === 0) {
    const maxLoanAmount = maxAffordableEmi * loanTenure * 12;
    return maxLoanAmount / (1 - downPaymentPercentage);
  }

  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfMonths = loanTenure * 12;

  // Calculate principal from EMI using reverse formula
  const maxLoanAmount = (maxAffordableEmi * (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1)) /
    (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths));

  // Total car price = loan amount / (1 - down payment percentage)
  return Math.round(maxLoanAmount / (1 - downPaymentPercentage));
}

/**
 * Main loan calculation function implementing the 30-5-15 rule
 */
export function calculateLoan(inputs: LoanInputs): LoanCalculationResult {
  const validation = validateLoanInputs(inputs);
  
  if (!validation.isValid) {
    throw new Error(`Invalid inputs: ${validation.errors.join(', ')}`);
  }

  const {
    carPrice,
    monthlySalary,
    interestRate,
    loanTenure,
    downPaymentPercentage = 0.3,
    maxEmiToSalaryRatio = 0.15,
  } = inputs;

  // Basic calculations
  const downPayment = Math.round(carPrice * downPaymentPercentage);
  const loanAmount = carPrice - downPayment;
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfMonths = loanTenure * 12;

  // EMI calculation
  const emi = calculateEMI(loanAmount, interestRate, loanTenure);
  
  // Affordability calculations
  const maxAffordableEmi = Math.round(monthlySalary * maxEmiToSalaryRatio);
  const isAffordable = emi <= maxAffordableEmi;
  
  // Total cost calculations
  const totalPayable = emi * numberOfMonths;
  const totalInterest = totalPayable - loanAmount;

  return {
    downPayment,
    loanAmount,
    emi,
    totalPayable,
    totalInterest,
    maxAffordableEmi,
    isAffordable,
    numberOfMonths,
    monthlyInterestRate,
  };
}

/**
 * Calculates the break-even point for different loan tenures
 */
export function compareLoadTenures(
  carPrice: number,
  monthlySalary: number,
  interestRate: number,
  tenureOptions: number[] = [3, 4, 5, 6, 7]
): Array<{ tenure: number; emi: number; totalInterest: number; isAffordable: boolean }> {
  return tenureOptions.map(tenure => {
    try {
      const result = calculateLoan({
        carPrice,
        monthlySalary,
        interestRate,
        loanTenure: tenure,
      });
      
      return {
        tenure,
        emi: result.emi,
        totalInterest: result.totalInterest,
        isAffordable: result.isAffordable,
      };
    } catch (error) {
      return {
        tenure,
        emi: 0,
        totalInterest: 0,
        isAffordable: false,
      };
    }
  });
}

/**
 * Utility function to format currency in Indian Rupees
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Utility function to format percentage
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}
