export function getFileName(url: string) {
  const regex = /[^/]+$/;
  return url.match(regex).toString();
}
