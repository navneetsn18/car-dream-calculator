
import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center gap-2 bg-white/10 dark:bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
      <Sun className="h-4 w-4 text-yellow-400" />
      <Switch
        checked={theme === 'dark'}
        onCheckedChange={toggleTheme}
        className="data-[state=checked]:bg-slate-700 data-[state=unchecked]:bg-blue-200"
      />
      <Moon className="h-4 w-4 text-blue-300" />
    </div>
  );
};

export default ThemeToggle;
