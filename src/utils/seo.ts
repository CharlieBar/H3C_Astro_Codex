export const toCanonical = (pathname: string) => new URL(pathname, 'https://h3chealth.com').toString();
