export const safeEvaluate = (expression: string): string => {
  try {
    // Sanitize expression: only allow numbers, operators, parens, dot
    const sanitized = expression.replace(/[^0-9+\-*/().]/g, '');
    if (!sanitized) return '';

    // Create a safe function to evaluate
    // eslint-disable-next-line no-new-func
    const result = new Function(`return ${sanitized}`)();

    if (!isFinite(result) || isNaN(result)) {
      return 'Error';
    }

    // Handle floating point precision
    const stringResult = String(result);
    if (stringResult.includes('.')) {
        // limit decimals to avoid overflow
        return String(parseFloat(result.toFixed(8)));
    }
    return stringResult;
  } catch (error) {
    return 'Error';
  }
};

export const calculateScientific = (func: string, value: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return 'Error';

    let res = 0;
    switch(func) {
        case 'sin': res = Math.sin(num); break;
        case 'cos': res = Math.cos(num); break;
        case 'tan': res = Math.tan(num); break;
        case 'log': res = Math.log10(num); break;
        case 'ln': res = Math.log(num); break;
        case 'sqrt': res = Math.sqrt(num); break;
        default: return value;
    }
    
    // Format result
    if (!isFinite(res) || isNaN(res)) return 'Error';
    if (String(res).includes('.')) return String(parseFloat(res.toFixed(8)));
    return String(res);
}