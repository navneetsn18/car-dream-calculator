
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { formatIndianNumber } from '@/utils/numberFormatter';

interface AffordabilityIndicatorProps {
  emi: number;
  maxAffordableEmi: number;
  isAffordable: boolean;
  monthlySalary: number;
}

const AffordabilityIndicator: React.FC<AffordabilityIndicatorProps> = ({
  emi,
  maxAffordableEmi,
  isAffordable,
  monthlySalary
}) => {
  const formatCurrency = (amount: number) => {
    return `₹${formatIndianNumber(amount)}`;
  };

  const emiPercentage = Math.round((emi / monthlySalary) * 100);

  return (
    <Card className="bg-white/10 dark:bg-white/10 light:bg-white/90 backdrop-blur-xl border border-white/20 dark:border-white/20 light:border-slate-300/30 text-white dark:text-white light:text-slate-900 shadow-2xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          {isAffordable ? (
            <CheckCircle className="h-5 w-5 text-emerald-400 dark:text-emerald-400 light:text-emerald-600" />
          ) : (
            <AlertCircle className="h-5 w-5 text-red-400 dark:text-red-400 light:text-red-600" />
          )}
          Affordability Check
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className={`rounded-xl p-4 sm:p-6 text-center transition-all duration-300 backdrop-blur-sm ${
          isAffordable 
            ? 'bg-gradient-to-br from-emerald-500/20 to-green-500/20 dark:from-emerald-500/20 dark:to-green-500/20 light:from-emerald-500/15 light:to-green-500/15 border border-emerald-400/30 dark:border-emerald-400/30 light:border-emerald-400/20' 
            : 'bg-gradient-to-br from-red-500/20 to-rose-500/20 dark:from-red-500/20 dark:to-rose-500/20 light:from-red-500/15 light:to-rose-500/15 border border-red-400/30 dark:border-red-400/30 light:border-red-400/20'
        }`}>
          <div className={`text-2xl sm:text-3xl font-bold mb-3 ${
            isAffordable 
              ? 'text-emerald-400 dark:text-emerald-400 light:text-emerald-600' 
              : 'text-red-400 dark:text-red-400 light:text-red-600'
          }`}>
            {isAffordable ? '✓ Affordable' : '✗ Not Affordable'}
          </div>
          <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600">
            {isAffordable 
              ? 'This car fits within your budget!' 
              : 'Consider a lower price or increase your income'
            }
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-600/20 to-gray-600/20 dark:from-slate-600/20 dark:to-gray-600/20 light:from-slate-600/15 light:to-gray-600/15 rounded-xl p-4 border border-slate-400/30 dark:border-slate-400/30 light:border-slate-400/20 backdrop-blur-sm transition-all duration-300">
            <div className="text-sm text-slate-200 dark:text-slate-200 light:text-slate-600 mb-2 font-medium">Your Monthly EMI</div>
            <div className="text-xl font-bold mb-1 break-all">{formatCurrency(emi)}</div>
            <div className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500">{emiPercentage}% of salary</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 dark:from-blue-500/20 dark:to-cyan-500/20 light:from-blue-500/15 light:to-cyan-500/15 rounded-xl p-4 border border-blue-400/30 dark:border-blue-400/30 light:border-blue-400/20 backdrop-blur-sm transition-all duration-300">
            <div className="text-sm text-blue-300 dark:text-blue-300 light:text-blue-700 mb-2 font-medium">Recommended Max EMI</div>
            <div className="text-xl font-bold text-blue-400 dark:text-blue-400 light:text-blue-600 mb-1 break-all">{formatCurrency(maxAffordableEmi)}</div>
            <div className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500">15% of salary</div>
          </div>
        </div>

        {/* EMI vs Salary Visual */}
        <div>
          <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mb-3 font-medium">EMI vs Salary Ratio</div>
          <div className="bg-slate-700/50 dark:bg-slate-800/50 light:bg-slate-200/50 rounded-full h-3 overflow-hidden shadow-inner backdrop-blur-sm">
            <div 
              className={`h-full transition-all duration-500 ${
                emiPercentage <= 15 
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500' 
                  : 'bg-gradient-to-r from-red-500 to-rose-500'
              }`}
              style={{ width: `${Math.min(emiPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 mt-2">
            <span>0%</span>
            <span className="text-yellow-400 dark:text-yellow-400 light:text-yellow-600">15% (Recommended)</span>
            <span>100%</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/15 to-cyan-500/15 dark:from-blue-500/15 dark:to-cyan-500/15 light:from-blue-500/10 light:to-cyan-500/10 rounded-xl p-4 text-sm border border-blue-400/20 dark:border-blue-400/20 light:border-blue-400/15 backdrop-blur-sm transition-all duration-300">
          <h4 className="font-semibold text-blue-300 dark:text-blue-300 light:text-blue-700 mb-3">💡 Tips:</h4>
          <ul className="text-slate-300 dark:text-slate-300 light:text-slate-600 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 mt-1">•</span>
              <span>Consider a higher down payment</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 mt-1">•</span>
              <span>Look for better interest rates</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 mt-1">•</span>
              <span>Extend loan tenure cautiously</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 dark:text-cyan-400 light:text-cyan-600 mt-1">•</span>
              <span>Factor in insurance & maintenance</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default AffordabilityIndicator;
