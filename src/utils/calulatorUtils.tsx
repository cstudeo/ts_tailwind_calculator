export const isLastCharOperator = (str: string): boolean => {
  const operators = ['+', '-', '*', '/'];
  return operators.includes(str.charAt(str.length - 1));
};

export const handleDefault = (
  prevResult: string,
  button: string,
): string => {
  const isDigit = !isNaN(parseFloat(button));
  const lastCharIsOperator = isLastCharOperator(prevResult);

  const lastNumberMatch = prevResult.match(/(\d+\.?\d*)$/);
  const lastNumber = lastNumberMatch ? lastNumberMatch[0] : '';
  const isDecimalNumber = lastNumber.includes('.');

  if (!isDecimalNumber) {
    if (lastNumber === '0') {
      return isDigit && button !== '0' ?
        prevResult.slice(0, -1) + button :
        prevResult;
    }
  }

  return prevResult + button;
};

export const calculate = (result: string): string => {
  let checkResult = result.replace('--', '+');
  try {
    return (eval(checkResult) || '') + '';
  } catch (e) {
    return 'NaN';
  }
};
