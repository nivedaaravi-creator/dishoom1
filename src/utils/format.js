export const fINR = (n) => '₹' + n.toLocaleString('en-IN');

export const fINRs = (n) => (n >= 1000 ? '₹' + (n / 1000).toFixed(1) + 'k' : '₹' + n);
