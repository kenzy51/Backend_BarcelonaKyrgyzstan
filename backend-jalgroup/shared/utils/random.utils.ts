export async function generateOrderNumber(): Promise<string> {
  const number = Math.floor(Math.random() * 10000);
  const code = number.toString().padStart(4, '0');
  const timestamp = new Date().getTime().toString();
  const prefix = timestamp.substr(timestamp.length - 8);

  return `${prefix}-${code}`;
}
