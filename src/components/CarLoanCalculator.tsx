import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Car, DollarSign } from 'lucide-react';
import CalculationResults from './CalculationResults';
import AffordabilityIndicator from './AffordabilityIndicator';
import NumberInput from './NumberInput';
import { calculateLoan, type LoanInputs } from '@/lib/loan';
import { BannerAd, RectangleAd } from './AdComponents';

const CarLoanCalculator = () => {
  const [carPrice, setCarPrice] = useState<number>(500000);
  const [monthlySalary, setMonthlySalary] = useState<number>(50000);
  const [interestRate, setInterestRate] = useState<number>(9);
  const [loanTenure, setLoanTenure] = useState<number>(5);

  // Calculations using the loan library
  const loanInputs: LoanInputs = {
    carPrice,
    monthlySalary,
    interestRate,
    loanTenure,
  };

  let calculationResult;
  try {
    calculationResult = calculateLoan(loanInputs);
  } catch (error) {
    // Fallback to safe defaults if calculation fails
    calculationResult = {
      downPayment: Math.round(carPrice * 0.3),
      loanAmount: Math.round(carPrice * 0.7),
      emi: 0,
      totalPayable: 0,
      totalInterest: 0,
      maxAffordableEmi: Math.round(monthlySalary * 0.15),
      isAffordable: false,
      numberOfMonths: loanTenure * 12,
      monthlyInterestRate: interestRate / 100 / 12,
    };
  }

  const {
    downPayment,
    loanAmount,
    emi,
    totalPayable,
    totalInterest,
    maxAffordableEmi,
    isAffordable,
  } = calculationResult;

  return (
    <div 
      className="max-w-7xl mx-auto space-y-6 sm:space-y-8"
      role="main"
      aria-label="Car Loan Calculator"
    >
      {/* Input Cards */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="bg-white/90 dark:bg-white/10 backdrop-blur-xl border border-slate-300/30 dark:border-white/20 text-slate-900 dark:text-white shadow-2xl transition-all duration-300 hover:bg-white/95 dark:hover:bg-white/15">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <Car className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Car Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="carPrice" className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                On Road Price (₹)
              </Label>
              <NumberInput
                id="carPrice"
                value={carPrice}
                onChange={setCarPrice}
                placeholder="Enter car price"
                className="bg-white/70 dark:bg-white/10 border border-slate-300/50 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 h-12 text-lg backdrop-blur-sm transition-all duration-300"
              />
            </div>
            
            <div className="space-y-4">
              <Label className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                Interest Rate: {interestRate}%
              </Label>
              <Slider
                value={[interestRate]}
                onValueChange={(value) => setInterestRate(value[0])}
                max={20}
                min={5}
                step={0.5}
                aria-label="Interest rate slider"
                aria-valuetext={`${interestRate}% interest rate`}
                className="w-full [&_.slider-track]:bg-slate-300/50 dark:[&_.slider-track]:bg-slate-600/50 [&_.slider-range]:bg-blue-600 dark:[&_.slider-range]:bg-blue-500 [&_.slider-thumb]:bg-blue-600 dark:[&_.slider-thumb]:bg-blue-500 transition-all duration-300"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <span>5%</span>
                <span>20%</span>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                Loan Tenure: {loanTenure} years
              </Label>
              <Slider
                value={[loanTenure]}
                onValueChange={(value) => setLoanTenure(value[0])}
                max={7}
                min={1}
                step={1}
                aria-label="Loan tenure slider"
                aria-valuetext={`${loanTenure} year${loanTenure > 1 ? 's' : ''} loan tenure`}
                className="w-full [&_.slider-track]:bg-slate-300/50 dark:[&_.slider-track]:bg-slate-600/50 [&_.slider-range]:bg-purple-600 dark:[&_.slider-range]:bg-purple-500 [&_.slider-thumb]:bg-purple-600 dark:[&_.slider-thumb]:bg-purple-500 transition-all duration-300"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <span>1 year</span>
                <span>7 years</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/90 dark:bg-white/10 backdrop-blur-xl border border-slate-300/30 dark:border-white/20 text-slate-900 dark:text-white shadow-2xl transition-all duration-300 hover:bg-white/95 dark:hover:bg-white/15">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
              <DollarSign className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              Income Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="salary" className="text-slate-700 dark:text-slate-200 text-sm font-medium">
                Monthly Salary (₹)
              </Label>
              <NumberInput
                id="salary"
                value={monthlySalary}
                onChange={setMonthlySalary}
                placeholder="Enter monthly salary"
                className="bg-white/70 dark:bg-white/10 border border-slate-300/50 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 h-12 text-lg backdrop-blur-sm transition-all duration-300"
              />
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/15 dark:to-cyan-500/15 rounded-xl p-4 sm:p-6 space-y-3 border border-blue-400/20 dark:border-blue-400/30 backdrop-blur-sm transition-all duration-300">
              <h3 className="font-semibold text-blue-700 dark:text-blue-300 text-lg">The 30-5-15 Rule</h3>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 dark:text-cyan-400 mt-1">•</span>
                  <span>30% down payment reduces loan burden</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 dark:text-cyan-400 mt-1">•</span>
                  <span>5 years optimal loan duration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 dark:text-cyan-400 mt-1">•</span>
                  <span>EMI should not exceed 15% of salary</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <div className="grid xl:grid-cols-3 gap-4 sm:gap-6">
        <div className="xl:col-span-2">
          <CalculationResults
            carPrice={carPrice}
            downPayment={downPayment}
            loanAmount={loanAmount}
            emi={emi}
            totalPayable={totalPayable}
            totalInterest={totalInterest}
            loanTenure={loanTenure}
          />
        </div>
        <div>
          <AffordabilityIndicator
            emi={emi}
            maxAffordableEmi={maxAffordableEmi}
            isAffordable={isAffordable}
            monthlySalary={monthlySalary}
          />
        </div>
        {/* Ad between input cards and results */}
        <RectangleAd className="my-6" show={true} />
        {/* Ad between input cards and results */}
        <RectangleAd className="my-6" show={true} />
        {/* Ad between input cards and results */}
        <RectangleAd className="my-6" show={true} />
      </div>

      {/* Banner ad under results */}
      <BannerAd className="mt-6" show={true} />
    </div>
  );
};

export default CarLoanCalculator;
