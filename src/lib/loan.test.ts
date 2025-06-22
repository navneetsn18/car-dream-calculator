import { describe, it, expect } from 'vitest';
import {
  calculateEMI,
  calculateLoan,
  calculateMaxAffordableCarPrice,
  validateLoanInputs,
  compareLoadTenures,
  formatCurrency,
  formatPercentage,
  type LoanInputs,
} from './loan';

describe('Loan Calculation Library', () => {
  describe('validateLoanInputs', () => {
    it('should validate correct inputs', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject zero or negative car price', () => {
      const inputs: LoanInputs = {
        carPrice: 0,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Car price must be greater than 0');
    });

    it('should reject negative monthly salary', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: -1000,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Monthly salary cannot be negative');
    });

    it('should reject negative interest rate', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: -5,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Interest rate cannot be negative');
    });

    it('should reject zero or negative loan tenure', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 0,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Loan tenure must be greater than 0');
    });

    it('should reject unreasonably high car price', () => {
      const inputs: LoanInputs = {
        carPrice: 150000000, // 15 crores
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Car price seems unreasonably high');
    });

    it('should reject unreasonably high interest rate', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 55,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Interest rate seems unreasonably high (above 50%)');
    });

    it('should reject loan tenure exceeding 10 years', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 12,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Loan tenure should not exceed 10 years for vehicles');
    });

    it('should reject invalid down payment percentage', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
        downPaymentPercentage: 1.5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Down payment percentage must be between 0 and 1 (exclusive)');
    });

    it('should accept zero monthly salary (edge case)', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 0,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = validateLoanInputs(inputs);
      expect(result.isValid).toBe(true);
    });
  });

  describe('calculateEMI', () => {
    it('should calculate EMI correctly for standard inputs', () => {
      const principal = 350000; // 5 lakh car - 30% down payment
      const interestRate = 9;
      const tenure = 5;

      const emi = calculateEMI(principal, interestRate, tenure);
      
      // Expected EMI should be around 7285 (manually calculated)
      expect(emi).toBeCloseTo(7285, -2); // Allow for rounding differences
    });

    it('should return 0 for zero or negative principal', () => {
      expect(calculateEMI(0, 9, 5)).toBe(0);
      expect(calculateEMI(-1000, 9, 5)).toBe(0);
    });

    it('should return 0 for zero or negative tenure', () => {
      expect(calculateEMI(350000, 9, 0)).toBe(0);
      expect(calculateEMI(350000, 9, -1)).toBe(0);
    });

    it('should handle zero interest rate correctly', () => {
      const principal = 350000;
      const tenure = 5;
      const expectedEmi = principal / (tenure * 12); // Simple division when no interest

      const emi = calculateEMI(principal, 0, tenure);
      expect(emi).toBe(expectedEmi);
    });

    it('should handle high interest rates', () => {
      const principal = 350000;
      const interestRate = 25; // High interest rate
      const tenure = 5;

      const emi = calculateEMI(principal, interestRate, tenure);
      expect(emi).toBeGreaterThan(0);
      expect(emi).toBeGreaterThan(principal / (tenure * 12)); // Should be higher than no-interest EMI
    });

    it('should handle very short tenure', () => {
      const principal = 100000;
      const interestRate = 9;
      const tenure = 1;

      const emi = calculateEMI(principal, interestRate, tenure);
      expect(emi).toBeGreaterThan(8000); // Should be higher for shorter tenure
    });
  });

  describe('calculateMaxAffordableCarPrice', () => {
    it('should calculate maximum affordable car price correctly', () => {
      const monthlySalary = 50000;
      const interestRate = 9;
      const tenure = 5;
      const downPayment = 0.3;
      const maxEmiRatio = 0.15;

      const maxPrice = calculateMaxAffordableCarPrice(
        monthlySalary,
        interestRate,
        tenure,
        downPayment,
        maxEmiRatio
      );

      // With 50k salary, 15% EMI ratio = 7500 max EMI
      // This should result in a car price around 5 lakh
      expect(maxPrice).toBeGreaterThan(400000);
      expect(maxPrice).toBeLessThan(600000);
    });

    it('should return 0 for zero or negative salary', () => {
      expect(calculateMaxAffordableCarPrice(0, 9, 5)).toBe(0);
      expect(calculateMaxAffordableCarPrice(-1000, 9, 5)).toBe(0);
    });

    it('should handle zero interest rate', () => {
      const monthlySalary = 60000;
      const tenure = 5;
      const maxEmiRatio = 0.15;
      const downPayment = 0.3;

      const maxPrice = calculateMaxAffordableCarPrice(
        monthlySalary,
        0, // Zero interest
        tenure,
        downPayment,
        maxEmiRatio
      );

      // With zero interest, calculation should be simpler
      const maxAffordableEmi = monthlySalary * maxEmiRatio;
      const maxLoanAmount = maxAffordableEmi * tenure * 12;
      const expectedMaxPrice = maxLoanAmount / (1 - downPayment);

      expect(maxPrice).toBeCloseTo(expectedMaxPrice, -2);
    });
  });

  describe('calculateLoan', () => {
    it('should calculate loan details correctly using 30-5-15 rule', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      
      // Verify 30-5-15 rule implementation
      expect(result.downPayment).toBe(150000); // 30% of 5 lakh
      expect(result.loanAmount).toBe(350000); // Remaining 70%
      expect(result.maxAffordableEmi).toBe(7500); // 15% of 50k salary
      expect(result.numberOfMonths).toBe(60); // 5 years
      expect(result.emi).toBeCloseTo(7285, -2);
      expect(result.isAffordable).toBe(true); // EMI < 15% of salary
      expect(result.totalInterest).toBeGreaterThan(0);
    });

    it('should throw error for invalid inputs', () => {
      const inputs: LoanInputs = {
        carPrice: -500000, // Invalid negative price
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
      };

      expect(() => calculateLoan(inputs)).toThrow('Invalid inputs');
    });

    it('should handle custom down payment percentage', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
        downPaymentPercentage: 0.2, // 20% instead of 30%
      };

      const result = calculateLoan(inputs);
      expect(result.downPayment).toBe(100000); // 20% of 5 lakh
      expect(result.loanAmount).toBe(400000); // Remaining 80%
    });

    it('should handle custom EMI to salary ratio', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 9,
        loanTenure: 5,
        maxEmiToSalaryRatio: 0.2, // 20% instead of 15%
      };

      const result = calculateLoan(inputs);
      expect(result.maxAffordableEmi).toBe(10000); // 20% of 50k salary
    });

    it('should mark loan as unaffordable when EMI exceeds 15% of salary', () => {
      const inputs: LoanInputs = {
        carPrice: 1000000, // High car price
        monthlySalary: 30000, // Low salary
        interestRate: 12,
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      expect(result.isAffordable).toBe(false);
      expect(result.emi).toBeGreaterThan(result.maxAffordableEmi);
    });

    it('should handle zero interest rate edge case', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 0,
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      expect(result.totalInterest).toBe(0);
      expect(result.emi).toBe(result.loanAmount / 60); // Simple division
    });

    it('should handle zero salary edge case', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 0,
        interestRate: 9,
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      expect(result.maxAffordableEmi).toBe(0);
      expect(result.isAffordable).toBe(false);
    });
  });

  describe('compareLoadTenures', () => {
    it('should compare different loan tenures correctly', () => {
      const carPrice = 500000;
      const monthlySalary = 50000;
      const interestRate = 9;
      const tenures = [3, 4, 5, 6, 7];

      const comparison = compareLoadTenures(carPrice, monthlySalary, interestRate, tenures);

      expect(comparison).toHaveLength(5);

      // Verify that shorter tenures have higher EMI
      expect(comparison[0].emi).toBeGreaterThan(comparison[4].emi); // 3 years > 7 years

      // Verify that shorter tenures have lower total interest (generally)
      expect(comparison[0].totalInterest).toBeLessThan(comparison[4].totalInterest);

      // All tenures should be calculated
      comparison.forEach(item => {
        expect(item.emi).toBeGreaterThan(0);
        expect(item.totalInterest).toBeGreaterThanOrEqual(0);
      });
    });

    it('should handle invalid inputs gracefully', () => {
      const comparison = compareLoadTenures(-500000, 50000, 9); // Invalid car price
      
      // Should return default tenures with 0 values
      expect(comparison).toHaveLength(5);
      comparison.forEach(item => {
        expect(item.emi).toBe(0);
        expect(item.totalInterest).toBe(0);
        expect(item.isAffordable).toBe(false);
      });
    });
  });

  describe('Utility Functions', () => {
    describe('formatCurrency', () => {
      it('should format currency in Indian Rupees', () => {
        expect(formatCurrency(500000)).toBe('₹5,00,000');
        expect(formatCurrency(1000)).toBe('₹1,000');
        expect(formatCurrency(50000.75)).toBe('₹50,001'); // Rounds to nearest rupee
      });

      it('should handle zero and negative amounts', () => {
        expect(formatCurrency(0)).toBe('₹0');
        expect(formatCurrency(-1000)).toBe('-₹1,000');
      });
    });

    describe('formatPercentage', () => {
      it('should format percentage with default 2 decimals', () => {
        expect(formatPercentage(9)).toBe('9.00%');
        expect(formatPercentage(9.5)).toBe('9.50%');
        expect(formatPercentage(9.123)).toBe('9.12%');
      });

      it('should format percentage with custom decimals', () => {
        expect(formatPercentage(9.123, 1)).toBe('9.1%');
        expect(formatPercentage(9.123, 3)).toBe('9.123%');
        expect(formatPercentage(9.123, 0)).toBe('9%');
      });
    });
  });

  describe('Edge Cases and Stress Tests', () => {
    it('should handle very large numbers', () => {
      const inputs: LoanInputs = {
        carPrice: 10000000, // 1 crore
        monthlySalary: 500000, // 5 lakh per month
        interestRate: 9,
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      expect(result.emi).toBeGreaterThan(0);
      expect(result.totalPayable).toBeGreaterThan(result.loanAmount);
    });

    it('should handle very small numbers', () => {
      const inputs: LoanInputs = {
        carPrice: 50000, // 50k car
        monthlySalary: 10000, // 10k salary
        interestRate: 9,
        loanTenure: 3,
      };

      const result = calculateLoan(inputs);
      expect(result.emi).toBeGreaterThan(0);
      expect(result.downPayment).toBe(15000); // 30% of 50k
    });

    it('should handle fractional interest rates', () => {
      const inputs: LoanInputs = {
        carPrice: 500000,
        monthlySalary: 50000,
        interestRate: 8.75, // Fractional interest
        loanTenure: 5,
      };

      const result = calculateLoan(inputs);
      expect(result.emi).toBeGreaterThan(0);
      expect(result.monthlyInterestRate).toBeCloseTo(8.75 / 100 / 12, 6);
    });

    it('should handle minimum viable loan', () => {
      const inputs: LoanInputs = {
        carPrice: 1000, // Very small car price
        monthlySalary: 1000, // Very small salary
        interestRate: 1, // Very low interest
        loanTenure: 1, // Very short tenure
      };

      const result = calculateLoan(inputs);
      expect(result.emi).toBeGreaterThan(0);
      expect(result.totalPayable).toBeGreaterThanOrEqual(result.loanAmount);
    });
  });
});
