export function allowsPreview(origin) {
  const url = new URL(origin);
  return url.origin === 'https://staging-dashboard-tim.pandanganjogja.com' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
}
