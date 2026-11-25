import { useLoaderData } from 'react-router';
import TermsAndConditionsView from '@features/terms/TermsView';
import { loadPublicTerms } from 'infrastructure/routing/SSRs/publicTerms.server';

// Public page: rendered on the server so crawlers without JavaScript (Meta's app review, search engines) see the full text
export async function loader() {
  const row = await loadPublicTerms();
  return { html: row?.terms ?? null, updatedAt: row?.updatedAt ?? null };
}

export const meta = () => [
  { title: 'Terms and Conditions | Stars Loyalty' },
  { name: 'description', content: 'The terms and conditions for using Stars Loyalty.' },
];

export default function TermsAndConditionsPage() {
  return <TermsAndConditionsView ssr={useLoaderData<typeof loader>()} />;
}
