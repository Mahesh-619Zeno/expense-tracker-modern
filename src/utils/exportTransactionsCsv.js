import formatDate from './formatDate';

const LINE_BREAK = String.fromCharCode(10);
const QUOTE = String.fromCharCode(34);
const SPECIAL_CHARS = new RegExp('[,' + QUOTE + String.fromCharCode(13) + LINE_BREAK + ']');

export const CSV_HEADERS = ['Date', 'Type', 'Category', 'Amount'];

export const escapeCsvField = (value) => {
  const text = String(value);
  if (SPECIAL_CHARS.test(text)) {
    return QUOTE + text.split(QUOTE).join(QUOTE + QUOTE) + QUOTE;
  }
  return text;
};

export const buildTransactionsCsv = (transactions) => {
  const headerLine = CSV_HEADERS.join(',');
  const rows = transactions.map((transaction) =>
    [
      formatDate(transaction.date),
      transaction.type,
      transaction.category,
      transaction.amount,
    ]
      .map(escapeCsvField)
      .join(',')
  );
  return [headerLine, ...rows].join(LINE_BREAK);
};

export const exportTransactionsToCsv = (transactions, now = new Date()) => {
  const csv = buildTransactionsCsv(transactions);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expense-tracker-transactions-${formatDate(now)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

