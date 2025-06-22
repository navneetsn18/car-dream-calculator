# Loan Calculation Library

A comprehensive TypeScript library for car loan calculations implementing the **30-5-15 rule** for responsible car financing.

## Features

- ✅ **30-5-15 Rule Implementation**: 30% down payment, 5 years optimal tenure, 15% max EMI-to-salary ratio
- ✅ **Comprehensive Validation**: Input validation with detailed error messages
- ✅ **Edge Case Handling**: Zero salary, negative inputs, high interest rates
- ✅ **Type Safety**: Full TypeScript support with strict typing
- ✅ **Unit Tested**: 36+ comprehensive unit tests covering all scenarios
- ✅ **Accessible**: Clear interfaces and utility functions

## Quick Start

```typescript
import { calculateLoan, type LoanInputs } from '@/lib/loan';

const loanInputs: LoanInputs = {
  carPrice: 500000,
  monthlySalary: 50000,
  interestRate: 9,
  loanTenure: 5,
};

const result = calculateLoan(loanInputs);
console.log(result.emi); // Monthly EMI
console.log(result.isAffordable); // Affordability based on 15% rule
```

## API Reference

### Interfaces

#### `LoanInputs`
```typescript
interface LoanInputs {
  carPrice: number;
  monthlySalary: number;
  interestRate: number;
  loanTenure: number;
  downPaymentPercentage?: number; // Default: 0.3 (30%)
  maxEmiToSalaryRatio?: number;   // Default: 0.15 (15%)
}
```

#### `LoanCalculationResult`
```typescript
interface LoanCalculationResult {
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
```

### Core Functions

#### `calculateLoan(inputs: LoanInputs): LoanCalculationResult`
Main calculation function implementing the 30-5-15 rule.

**Example:**
```typescript
const result = calculateLoan({
  carPrice: 800000,
  monthlySalary: 75000,
  interestRate: 8.5,
  loanTenure: 5,
});
```

#### `calculateEMI(principal: number, annualInterestRate: number, tenureInYears: number): number`
Calculates monthly EMI using the standard loan formula.

**Formula:** `EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

**Example:**
```typescript
const emi = calculateEMI(350000, 9, 5); // Returns ~7285
```

#### `calculateMaxAffordableCarPrice(monthlySalary: number, interestRate: number, loanTenure: number, downPaymentPercentage?: number, maxEmiToSalaryRatio?: number): number`
Calculates the maximum car price you can afford based on salary constraints.

**Example:**
```typescript
const maxPrice = calculateMaxAffordableCarPrice(60000, 9, 5); // Returns affordable car price
```

#### `validateLoanInputs(inputs: LoanInputs): ValidationResult`
Validates input parameters and returns detailed error messages.

**Example:**
```typescript
const validation = validateLoanInputs(inputs);
if (!validation.isValid) {
  console.log(validation.errors); // Array of error messages
}
```

### Utility Functions

#### `compareLoadTenures(carPrice: number, monthlySalary: number, interestRate: number, tenureOptions?: number[]): Array<...>`
Compares different loan tenures to help choose the optimal duration.

#### `formatCurrency(amount: number): string`
Formats numbers as Indian Rupees currency.

**Example:**
```typescript
formatCurrency(500000); // "₹5,00,000"
```

#### `formatPercentage(value: number, decimals?: number): string`
Formats numbers as percentage with configurable decimal places.

**Example:**
```typescript
formatPercentage(9.5); // "9.50%"
formatPercentage(9.123, 1); // "9.1%"
```

## Validation Rules

The library implements comprehensive validation:

### Required Validations
- Car price must be > 0
- Monthly salary must be ≥ 0
- Interest rate must be ≥ 0
- Loan tenure must be > 0

### Reasonable Limits
- Car price ≤ ₹10 crores
- Interest rate ≤ 50%
- Loan tenure ≤ 10 years
- Down payment: 0% < percentage < 100%
- EMI ratio: 0% ≤ ratio ≤ 100%

## Edge Cases Handled

1. **Zero Interest Rate**: Uses simple division (principal ÷ months)
2. **Zero Salary**: Marks loan as unaffordable, calculates basic EMI
3. **Negative Inputs**: Comprehensive validation with clear error messages
4. **High Interest Rates**: Handles extreme values gracefully
5. **Very Large/Small Numbers**: Robust calculations for all practical ranges

## The 30-5-15 Rule

This library implements the industry-standard **30-5-15 rule** for responsible car financing:

- **30%**: Minimum down payment to reduce loan burden
- **5 years**: Optimal loan duration balancing EMI and total interest
- **15%**: Maximum EMI as percentage of monthly salary

### Why This Rule?

1. **30% Down Payment**: Reduces loan amount, lowers EMI, and builds equity
2. **5 Year Tenure**: Balances monthly affordability with total interest cost
3. **15% EMI Limit**: Ensures loan doesn't strain your monthly budget

## Testing

The library includes 36+ comprehensive unit tests covering:

- ✅ Standard calculations
- ✅ Edge cases (zero values, negative inputs)
- ✅ Validation scenarios
- ✅ High/low boundary values
- ✅ Error handling
- ✅ Utility functions

Run tests with:
```bash
npm run test        # Watch mode
npm run test:run    # Single run
npm run test:ui     # UI mode
```

## Examples

### Basic Car Loan Calculation
```typescript
import { calculateLoan } from '@/lib/loan';

const result = calculateLoan({
  carPrice: 600000,    // ₹6 lakh car
  monthlySalary: 60000, // ₹60k salary
  interestRate: 9.5,   // 9.5% annual rate
  loanTenure: 5,       // 5 years
});

console.log(`Monthly EMI: ${result.emi}`);
console.log(`Is Affordable: ${result.isAffordable}`);
console.log(`Total Interest: ${result.totalInterest}`);
```

### Custom Down Payment
```typescript
const result = calculateLoan({
  carPrice: 500000,
  monthlySalary: 50000,
  interestRate: 8,
  loanTenure: 4,
  downPaymentPercentage: 0.4, // 40% down payment
});
```

### Affordability Check
```typescript
import { calculateMaxAffordableCarPrice } from '@/lib/loan';

const maxAffordable = calculateMaxAffordableCarPrice(
  45000, // ₹45k salary
  9,     // 9% interest
  5      // 5 years
);

console.log(`You can afford a car up to: ₹${maxAffordable}`);
```

### Tenure Comparison
```typescript
import { compareLoadTenures } from '@/lib/loan';

const comparison = compareLoadTenures(500000, 50000, 9, [3, 4, 5, 6, 7]);
comparison.forEach(({ tenure, emi, totalInterest, isAffordable }) => {
  console.log(`${tenure} years: EMI ₹${emi}, Interest ₹${totalInterest}, Affordable: ${isAffordable}`);
});
```

## Error Handling

The library throws descriptive errors for invalid inputs:

```typescript
try {
  const result = calculateLoan({
    carPrice: -100000, // Invalid negative price
    monthlySalary: 50000,
    interestRate: 9,
    loanTenure: 5,
  });
} catch (error) {
  console.error(error.message); // "Invalid inputs: Car price must be greater than 0"
}
```

## Integration with Components

The library is designed to integrate seamlessly with React components:

```typescript
import { calculateLoan, type LoanInputs } from '@/lib/loan';

const CarLoanCalculator = () => {
  const [inputs, setInputs] = useState<LoanInputs>({
    carPrice: 500000,
    monthlySalary: 50000,
    interestRate: 9,
    loanTenure: 5,
  });

  const result = useMemo(() => {
    try {
      return calculateLoan(inputs);
    } catch (error) {
      // Handle validation errors
      return null;
    }
  }, [inputs]);

  // Use result in component render
};
```

## Performance

- **Fast Calculations**: All calculations complete in < 1ms
- **Memory Efficient**: No unnecessary object creation
- **Type Safe**: Zero runtime type errors with TypeScript
- **Tree Shakable**: Import only the functions you need

## Contributing

When contributing to this library:

1. **Add Tests**: All new features must include comprehensive unit tests
2. **Maintain Types**: Ensure strict TypeScript compliance
3. **Document Changes**: Update this README for any API changes
4. **Follow Patterns**: Maintain consistent coding patterns

## License

Part of the Car Dream Calculator project. See project license for details.
