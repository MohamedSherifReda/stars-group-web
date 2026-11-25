import { useLoaderData } from 'react-router';
import PrivacyPolicyView from '@features/terms/PrivacyPolicyView';
import { loadPublicTerms } from 'infrastructure/routing/SSRs/publicTerms.server';

// Public page: rendered on the server so crawlers without JavaScript (Meta's app review, search engines) see the full text
export async function loader() {
  const row = await loadPublicTerms();
  return { html: row?.policy ?? null, updatedAt: row?.updatedAt ?? null };
}

export const meta = () => [
  { title: 'Privacy Policy | Stars Loyalty' },
  { name: 'description', content: 'How Stars Loyalty collects, uses and protects your personal data.' },
];

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyView ssr={useLoaderData<typeof loader>()} />;
}
