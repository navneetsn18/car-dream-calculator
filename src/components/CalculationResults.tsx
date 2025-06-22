import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator } from 'lucide-react';
import { formatIndianNumber } from '@/utils/numberFormatter';

interface CalculationResultsProps {
  carPrice: number;
  downPayment: number;
  loanAmount: number;
  emi: number;
  totalPayable: number;
  totalInterest: number;
  loanTenure: number;
}

const CalculationResults: React.FC<CalculationResultsProps> = ({
  carPrice,
  downPayment,
  loanAmount,
  emi,
  totalPayable,
  totalInterest,
  loanTenure
}) => {
  const formatCurrency = (amount: number) => {
    return `₹${formatIndianNumber(amount)}`;
  };

  return (
    <Card className="bg-white/90 dark:bg-white/10 backdrop-blur-xl border border-slate-300/30 dark:border-white/20 text-slate-900 dark:text-white shadow-2xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Calculator className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          Loan Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 dark:from-blue-500/20 dark:to-cyan-500/20 rounded-xl p-4 border border-blue-400/20 dark:border-blue-400/30 backdrop-blur-sm transition-all duration-300 hover:from-blue-500/25 hover:to-cyan-500/25 dark:hover:from-blue-500/30 dark:hover:to-cyan-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 mb-2 font-medium">Car Price</div>
            <div className="text-lg sm:text-xl font-bold break-all">{formatCurrency(carPrice)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500/15 to-green-500/15 dark:from-emerald-500/20 dark:to-green-500/20 rounded-xl p-4 border border-emerald-400/20 dark:border-emerald-400/30 backdrop-blur-sm transition-all duration-300 hover:from-emerald-500/25 hover:to-green-500/25 dark:hover:from-emerald-500/30 dark:hover:to-green-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 mb-2 font-medium">Down Payment (30%)</div>
            <div className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 break-all">{formatCurrency(downPayment)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500/15 to-amber-500/15 dark:from-orange-500/20 dark:to-amber-500/20 rounded-xl p-4 border border-orange-400/20 dark:border-orange-400/30 backdrop-blur-sm transition-all duration-300 hover:from-orange-500/25 hover:to-amber-500/25 dark:hover:from-orange-500/30 dark:hover:to-amber-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-orange-700 dark:text-orange-300 mb-2 font-medium">Loan Amount</div>
            <div className="text-lg sm:text-xl font-bold text-orange-600 dark:text-orange-400 break-all">{formatCurrency(loanAmount)}</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/15 to-violet-500/15 dark:from-purple-500/20 dark:to-violet-500/20 rounded-xl p-4 border border-purple-400/20 dark:border-purple-400/30 backdrop-blur-sm transition-all duration-300 hover:from-purple-500/25 hover:to-violet-500/25 dark:hover:from-purple-500/30 dark:hover:to-violet-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-purple-700 dark:text-purple-300 mb-2 font-medium">Monthly EMI</div>
            <div className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400 break-all">{formatCurrency(emi)}</div>
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">for {loanTenure} years</div>
          </div>
          
          <div className="bg-gradient-to-br from-red-500/15 to-rose-500/15 dark:from-red-500/20 dark:to-rose-500/20 rounded-xl p-4 border border-red-400/20 dark:border-red-400/30 backdrop-blur-sm transition-all duration-300 hover:from-red-500/25 hover:to-rose-500/25 dark:hover:from-red-500/30 dark:hover:to-rose-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-red-700 dark:text-red-300 mb-2 font-medium">Total Interest</div>
            <div className="text-lg sm:text-xl font-bold text-red-600 dark:text-red-400 break-all">{formatCurrency(totalInterest)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-slate-500/15 to-gray-500/15 dark:from-slate-500/20 dark:to-gray-500/20 rounded-xl p-4 border border-slate-400/20 dark:border-slate-400/30 backdrop-blur-sm transition-all duration-300 hover:from-slate-500/25 hover:to-gray-500/25 dark:hover:from-slate-500/30 dark:hover:to-gray-500/30 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mb-2 font-medium">Total Amount Payable</div>
            <div className="text-lg sm:text-xl font-bold break-all">{formatCurrency(totalPayable)}</div>
          </div>
        </div>

        {/* Visual breakdown with better color distinction */}
        <div className="mt-6">
          <div className="text-sm text-slate-600 dark:text-slate-300 mb-3 font-medium">Payment Breakdown</div>
          <div className="flex rounded-lg overflow-hidden h-3 sm:h-4 shadow-inner">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-green-500 transition-all duration-500" 
              style={{ width: `${(downPayment / carPrice) * 100}%` }}
              title="Down Payment"
            ></div>
            <div 
              className="bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500" 
              style={{ width: `${(loanAmount / carPrice) * 100}%` }}
              title="Principal Amount"
            ></div>
            <div 
              className="bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-500" 
              style={{ width: `${(totalInterest / (carPrice + totalInterest)) * 100}%` }}
              title="Interest"
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-2">
            <span className="text-emerald-600 dark:text-emerald-400">Down Payment</span>
            <span className="text-blue-600 dark:text-blue-400">Principal</span>
            <span className="text-red-600 dark:text-red-400">Interest</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CalculationResults;
