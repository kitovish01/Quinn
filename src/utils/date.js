export function addMonths(date, n){ const d = new Date(date); d.setMonth(d.getMonth()+n); return d }
export function startOfMonth(d){ return new Date(d.getFullYear(), d.getMonth(), 1) }
export function daysInMonth(d){ return new Date(d.getFullYear(), d.getMonth()+1, 0).getDate() }
export function monthKey(d){ return `${d.getFullYear()}-${d.getMonth()}` }
