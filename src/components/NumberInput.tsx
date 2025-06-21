
import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { formatIndianNumber, parseIndianNumber } from '@/utils/numberFormatter';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  placeholder,
  className,
  id
}) => {
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (value === 0) {
      setDisplayValue('');
    } else {
      setDisplayValue(formatIndianNumber(value));
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Remove commas and non-digit characters except for the first character
    const cleanValue = inputValue.replace(/[^0-9]/g, '');
    
    if (cleanValue === '') {
      setDisplayValue('');
      onChange(0);
      return;
    }

    const numericValue = parseInt(cleanValue, 10);
    if (!isNaN(numericValue)) {
      setDisplayValue(formatIndianNumber(numericValue));
      onChange(numericValue);
    }
  };

  const handleFocus = () => {
    if (value === 0) {
      setDisplayValue('');
    }
  };

  const handleBlur = () => {
    if (displayValue === '') {
      onChange(0);
    }
  };

  return (
    <Input
      id={id}
      type="text"
      value={displayValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      placeholder={placeholder}
      className={className}
    />
  );
};

export default NumberInput;
