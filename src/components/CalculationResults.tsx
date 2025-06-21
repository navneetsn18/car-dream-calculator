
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
    <Card className="bg-white/10 dark:bg-white/10 light:bg-white/90 backdrop-blur-xl border border-white/20 dark:border-white/20 light:border-slate-300/30 text-white dark:text-white light:text-slate-900 shadow-2xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Calculator className="h-5 w-5 text-purple-400 dark:text-purple-400 light:text-purple-600" />
          Loan Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 dark:from-blue-500/20 dark:to-cyan-500/20 light:from-blue-500/15 light:to-cyan-500/15 rounded-xl p-4 border border-blue-400/30 dark:border-blue-400/30 light:border-blue-400/20 backdrop-blur-sm transition-all duration-300 hover:from-blue-500/30 hover:to-cyan-500/30 dark:hover:from-blue-500/30 dark:hover:to-cyan-500/30 light:hover:from-blue-500/25 light:hover:to-cyan-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-blue-300 dark:text-blue-300 light:text-blue-700 mb-2 font-medium">Car Price</div>
            <div className="text-lg sm:text-xl font-bold break-all">{formatCurrency(carPrice)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500/20 to-green-500/20 dark:from-emerald-500/20 dark:to-green-500/20 light:from-emerald-500/15 light:to-green-500/15 rounded-xl p-4 border border-emerald-400/30 dark:border-emerald-400/30 light:border-emerald-400/20 backdrop-blur-sm transition-all duration-300 hover:from-emerald-500/30 hover:to-green-500/30 dark:hover:from-emerald-500/30 dark:hover:to-green-500/30 light:hover:from-emerald-500/25 light:hover:to-green-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-emerald-300 dark:text-emerald-300 light:text-emerald-700 mb-2 font-medium">Down Payment (30%)</div>
            <div className="text-lg sm:text-xl font-bold text-emerald-400 dark:text-emerald-400 light:text-emerald-600 break-all">{formatCurrency(downPayment)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-500/20 to-amber-500/20 dark:from-orange-500/20 dark:to-amber-500/20 light:from-orange-500/15 light:to-amber-500/15 rounded-xl p-4 border border-orange-400/30 dark:border-orange-400/30 light:border-orange-400/20 backdrop-blur-sm transition-all duration-300 hover:from-orange-500/30 hover:to-amber-500/30 dark:hover:from-orange-500/30 dark:hover:to-amber-500/30 light:hover:from-orange-500/25 light:hover:to-amber-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-orange-300 dark:text-orange-300 light:text-orange-700 mb-2 font-medium">Loan Amount</div>
            <div className="text-lg sm:text-xl font-bold text-orange-400 dark:text-orange-400 light:text-orange-600 break-all">{formatCurrency(loanAmount)}</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/20 to-violet-500/20 dark:from-purple-500/20 dark:to-violet-500/20 light:from-purple-500/15 light:to-violet-500/15 rounded-xl p-4 border border-purple-400/30 dark:border-purple-400/30 light:border-purple-400/20 backdrop-blur-sm transition-all duration-300 hover:from-purple-500/30 hover:to-violet-500/30 dark:hover:from-purple-500/30 dark:hover:to-violet-500/30 light:hover:from-purple-500/25 light:hover:to-violet-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-purple-300 dark:text-purple-300 light:text-purple-700 mb-2 font-medium">Monthly EMI</div>
            <div className="text-lg sm:text-xl font-bold text-purple-400 dark:text-purple-400 light:text-purple-600 break-all">{formatCurrency(emi)}</div>
            <div className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-1">for {loanTenure} years</div>
          </div>
          
          <div className="bg-gradient-to-br from-red-500/20 to-rose-500/20 dark:from-red-500/20 dark:to-rose-500/20 light:from-red-500/15 light:to-rose-500/15 rounded-xl p-4 border border-red-400/30 dark:border-red-400/30 light:border-red-400/20 backdrop-blur-sm transition-all duration-300 hover:from-red-500/30 hover:to-rose-500/30 dark:hover:from-red-500/30 dark:hover:to-rose-500/30 light:hover:from-red-500/25 light:hover:to-rose-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-red-300 dark:text-red-300 light:text-red-700 mb-2 font-medium">Total Interest</div>
            <div className="text-lg sm:text-xl font-bold text-red-400 dark:text-red-400 light:text-red-600 break-all">{formatCurrency(totalInterest)}</div>
          </div>
          
          <div className="bg-gradient-to-br from-slate-500/20 to-gray-500/20 dark:from-slate-500/20 dark:to-gray-500/20 light:from-slate-500/15 light:to-gray-500/15 rounded-xl p-4 border border-slate-400/30 dark:border-slate-400/30 light:border-slate-400/20 backdrop-blur-sm transition-all duration-300 hover:from-slate-500/30 hover:to-gray-500/30 dark:hover:from-slate-500/30 dark:hover:to-gray-500/30 light:hover:from-slate-500/25 light:hover:to-gray-500/25 h-24 flex flex-col justify-center">
            <div className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 mb-2 font-medium">Total Amount Payable</div>
            <div className="text-lg sm:text-xl font-bold break-all">{formatCurrency(totalPayable)}</div>
          </div>
        </div>

        {/* Visual breakdown with better color distinction */}
        <div className="mt-6">
          <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mb-3 font-medium">Payment Breakdown</div>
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
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 mt-2">
            <span className="text-emerald-400 dark:text-emerald-400 light:text-emerald-600">Down Payment</span>
            <span className="text-blue-400 dark:text-blue-400 light:text-blue-600">Principal</span>
            <span className="text-red-400 dark:text-red-400 light:text-red-600">Interest</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CalculationResults;
