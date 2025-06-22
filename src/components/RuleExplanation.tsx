import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Percent, Calendar } from 'lucide-react';

const RuleExplanation = () => {
  return (
    <div className="my-12 sm:my-16">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 font-orbitron">
        Understanding the 30-5-15 Rule
      </h2>
      <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
        
        <Card className="bg-white/50 dark:bg-slate-800/50 border-slate-300/40 dark:border-slate-700/60 backdrop-blur-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold font-outfit">30% Down Payment</CardTitle>
            <DollarSign className="w-6 h-6 text-blue-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              Aim to make a down payment of at least 30% of the car's on-road price. A larger down payment reduces your loan amount, which means lower monthly payments and less interest paid over the life of the loan. It also protects you from being "upside-down" on your loan if the car's value depreciates quickly.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/50 dark:bg-slate-800/50 border-slate-300/40 dark:border-slate-700/60 backdrop-blur-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold font-outfit">5-Year Loan Term</CardTitle>
            <Calendar className="w-6 h-6 text-purple-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              Your car loan tenure should not exceed 5 years (60 months). While longer terms might offer lower EMIs, you'll end up paying significantly more in total interest. A shorter loan term ensures you pay off the car faster and build equity sooner.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/50 dark:bg-slate-800/50 border-slate-300/40 dark:border-slate-700/60 backdrop-blur-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-semibold font-outfit">15% of Salary EMI</CardTitle>
            <Percent className="w-6 h-6 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              Your Equated Monthly Installment (EMI) should not be more than 15% of your post-tax monthly income. This ensures that your car payment doesn't strain your budget, leaving enough room for other essential expenses, savings, and investments.
            </p>
          </CardContent>
        </Card>
        
      </div>
    </div>
  );
};

export default RuleExplanation; 