export function computeDerived(expr: string, parentValues: any[]) {
  try {
    let fn: Function;
    if (expr.includes('=>')) {
      fn = new Function(`return (${expr});`)();
    } else {
      const argNames = parentValues.map((_, i) => `p${i}`);
      fn = new Function(...argNames, `return (${expr});`);
    }
    return fn(...parentValues);
  } catch {
    return '';
  }
}
