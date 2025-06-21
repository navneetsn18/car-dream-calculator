
export const formatIndianNumber = (num: number): string => {
  if (num === 0) return '0';
  
  const numStr = num.toString();
  const len = numStr.length;
  
  if (len <= 3) return numStr;
  
  let result = '';
  let count = 0;
  
  for (let i = len - 1; i >= 0; i--) {
    if (count === 3 || (count > 3 && (count - 3) % 2 === 0)) {
      result = ',' + result;
    }
    result = numStr[i] + result;
    count++;
  }
  
  return result;
};

export const parseIndianNumber = (str: string): number => {
  return parseFloat(str.replace(/,/g, '')) || 0;
};
