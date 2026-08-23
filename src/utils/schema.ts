import { organizationId } from '../data/schema';
export const serviceSchema = (name: string, url: string) => ({ '@context':'https://schema.org', '@type':'Service', name, url, provider:{ '@id':organizationId } });
