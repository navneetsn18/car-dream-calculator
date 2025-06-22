import CarLoanCalculator from '@/components/CarLoanCalculator';
import ThemeToggle from '@/components/ThemeToggle';
import BackgroundGrid from '@/components/BackgroundGrid';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { TypewriterEffectCycling } from "@/components/ui/typewriter-effect";
import RuleExplanation from '@/components/RuleExplanation';

const Index = () => {
  const words = [
    {
      text: "Use",
    },
    {
      text: "Smart",
    },
    {
      text: "30-5-15",
      className: "text-blue-500 dark:text-blue-400",
    },
    {
      text: "rule",
    },
    {
      text: "to",
    },
    {
      text: "determine",
    },
    {
      text: "if",
    },
    {
      text: "you",
    },
    {
      text: "can",
    },
    {
      text: "afford",
    },
    {
      text: "your",
    },
    {
      text: "dream",
    },
    {
      text: "car",
    },
    {
      text: "🏎️",
    },
  ];

  return (
    <ThemeProvider>
      <div className="min-h-screen relative text-slate-900 dark:text-white transition-colors duration-300">
        <BackgroundGrid />
        <div className="relative z-10">
          <div className="container mx-auto px-4 py-6 sm:py-8">
            <div className="flex justify-end mb-6">
              <ThemeToggle />
            </div>
            
            <div className="text-center mb-8 sm:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in font-orbitron bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent tracking-tight">
                Car Loan Calculator
              </h1>
              
              <div className="max-w-4xl mx-auto">
                <TypewriterEffectCycling 
                  className="text-slate-600 dark:text-slate-300 animate-fade-in font-space-grotesk text-lg sm:text-xl md:text-2xl font-medium tracking-wide" 
                  words={words}
                  typeSpeed={100}
                  deleteSpeed={50}
                  delayAfterType={3000}
                  delayAfterDelete={1000}
                />
              </div>
              
              <div className="flex justify-center items-center mt-6 animate-fade-in">
                <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl p-4 sm:p-6 border border-slate-300/30 dark:border-white/20 shadow-2xl transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm sm:text-base font-outfit">
                    <span className="font-semibold text-blue-600 dark:text-blue-300">30% Down Payment</span>
                    <span className="hidden sm:inline text-slate-500 dark:text-slate-400">•</span>
                    <span className="font-semibold text-purple-600 dark:text-purple-300">5 Years Loan</span>
                    <span className="hidden sm:inline text-slate-500 dark:text-slate-400">•</span>
                    <span className="font-semibold text-cyan-600 dark:text-cyan-300">15% of Salary EMI</span>
                  </div>
                </div>
              </div>
            </div>
            
            <CarLoanCalculator />
            <RuleExplanation />
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;