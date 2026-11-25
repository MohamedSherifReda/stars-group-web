import { TERMS_QUERY_KEY, termsAPI, useTermsRow } from '@features/terms/Terms.api';
import { usePathname } from '@hooks/usePathname';

import { useMutation } from '@tanstack/react-query';
import { Button } from '@ui/common/button';
import { Skeleton } from '@ui/common/skeleton';
import TextEditor, { getBoundedEditorContent } from '@ui/common/TextEditor';
import DateFormatter from '@utils/dateFormatter';
import { sanitizeRichText } from '@utils/sanitizeHtml';
import { queryClient } from '@utils/queryClient';
import type { Terms } from 'core/types/terms.types';
import { useIsAdmin } from 'infrastructure/store/auth';
import { Edit, Save } from 'lucide-react';
import { Suspense, useRef, useState } from 'react';
import toast from 'react-hot-toast';

/** Server-rendered copy of the text, passed by the public route so crawlers without JavaScript can read it. */
export interface LegalPageSsr {
  html: string | null;
  updatedAt: string | null;
}

const TermsAndConditions = ({ ssr }: { ssr?: LegalPageSsr }) => {
  const [isEditing, setIsEditing] = useState(false);
  const pathName = usePathname();

  // Role comes from the server profile, not from storage
  const isAdmin = useIsAdmin();
  const editorRef = useRef(null);
  const {
    data: termsRow,
    isLoading: isLoadingTerms,
    isFetching: isFetchingTerms,
    refetch: refetchTerms,
  } = useTermsRow();

  const updateTermsMutation = useMutation({
    mutationFn: (terms: Pick<Terms, 'terms'>) => termsAPI.updateTerms(terms),
    onSuccess: () => {
      toast.success('Terms and conditions updated successfully');
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: TERMS_QUERY_KEY });
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || 'Failed to update terms and conditions'
      );
    },
  });
  function onSaveHandler() {
    if (editorRef.current) {
      const html = getBoundedEditorContent(editorRef.current);
      if (html === null) return;
      // Send only the terms field; the privacy policy is saved by its own page
      updateTermsMutation.mutate({ terms: html });
    }
  }

  // Load the latest row before editing so another admin's change isn't overwritten
  async function startEditing() {
    const result = await refetchTerms();
    if (result.isError) {
      toast.error('Failed to load the latest terms and conditions');
      return;
    }
    setIsEditing(true);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="">
        <div className="flex justify-end mb-4">
          {isAdmin && pathName === '/settings' && (
            <Button
              disabled={
                isLoadingTerms ||
                (!isEditing && isFetchingTerms) ||
                updateTermsMutation.isPending
              }
              onClick={() => {
                if (!isEditing) {
                  startEditing();
                } else {
                  onSaveHandler();
                }
              }}
            >
              {isEditing ? (
                <Save className="w-4 h-4 mr-2" />
              ) : (
                <Edit className="w-4 h-4 mr-2" />
              )}
              {isEditing
                ? 'Save'
                : updateTermsMutation.isPending
                ? 'Saving...'
                : 'Edit'}
            </Button>
          )}
        </div>
        {isEditing ? (
          <Suspense fallback={<Skeleton className="w-full h-full" />}>
            <TextEditor
              ref={editorRef}
              initialValue={termsRow?.terms as string}
            />
          </Suspense>
        ) : (
          <main className="p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Terms and Conditions
              </h1>
              <Suspense fallback={<Skeleton className="w-full h-full" />}>
                <div>
                  <p className="text-sm text-gray-500 mb-4">
                    <strong>Last Updated:</strong>{' '}
                    {DateFormatter.formatDate(
                      (termsRow?.updated_at ?? ssr?.updatedAt) as string
                    )}
                  </p>
                </div>
                <div
                  dangerouslySetInnerHTML={{
                    __html: termsRow ? sanitizeRichText(termsRow.terms) : (ssr?.html ?? ''),
                  }}
                />
              </Suspense>
              {/* <div className="space-y-6 text-gray-700">
                <section>
                  <p className="text-sm text-gray-500 mb-4">
                    <strong>Last Updated:</strong> November 18, 2025
                  </p>
                  <p className="leading-relaxed">
                    Welcome to Stars Group Mobile App. These Terms and
                    Conditions ("Terms") govern your access to and use of our
                    mobile application. By downloading, installing, accessing,
                    or using the Stars Group Mobile App, you agree to be bound
                    by these Terms. If you do not agree to these Terms, please
                    do not use our app.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    1. Acceptance of Terms
                  </h2>
                  <p className="leading-relaxed">
                    By downloading, installing, accessing, or using the Stars
                    Group Mobile App, you acknowledge that you have read,
                    understood, and agree to be bound by these Terms and
                    Conditions, as well as our Privacy Policy. These Terms
                    constitute a legally binding agreement between you and Stars
                    Group.
                  </p>
                  <p className="leading-relaxed mt-2">
                    If you do not agree to these Terms, you must immediately
                    uninstall the app and discontinue its use.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    2. Description of Service
                  </h2>
                  <p className="leading-relaxed mb-2">
                    Stars Group Mobile App is a mobile application platform that
                    allows users to:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      Browse and discover various brands and their products
                    </li>
                    <li>View featured products for each brand</li>
                    <li>Access promotional banners and special offers</li>
                    <li>Explore brand information and catalogs</li>
                    <li>
                      Receive notifications about new products and promotions
                    </li>
                    <li>Save favorite brands and products</li>
                  </ul>
                  <p className="leading-relaxed mt-2">
                    The app content, including brands, products, and promotional
                    materials, is managed by Stars Group administrators and may
                    be updated at any time.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    3. User Accounts and Registration
                  </h2>
                  <div className="space-y-3 pl-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        3.1 Account Creation
                      </h3>
                      <p className="leading-relaxed">
                        While some features of the app may be accessible without
                        an account, certain features may require you to create
                        an account. If you choose to create an account, you
                        agree to provide accurate, current, and complete
                        information during the registration process and to
                        update such information to keep it accurate, current,
                        and complete.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        3.2 Account Security
                      </h3>
                      <p className="leading-relaxed mb-2">
                        If you create an account, you are responsible for:
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>
                          Maintaining the confidentiality of your account
                          credentials
                        </li>
                        <li>All activities that occur under your account</li>
                        <li>
                          Notifying us immediately of any unauthorized access or
                          security breach
                        </li>
                        <li>
                          Using strong passwords and secure authentication
                          methods
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        3.3 Account Eligibility
                      </h3>
                      <p className="leading-relaxed">
                        You must be at least 13 years old to use the app. If you
                        are under 18 years old, you must have your parent or
                        guardian's permission to use the app. By using the app,
                        you represent that you meet these age requirements.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    4. User Responsibilities and Conduct
                  </h2>
                  <p className="leading-relaxed mb-2">
                    As a user of the Stars Group Mobile App, you agree to:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      Use the app only for lawful purposes and in accordance
                      with these Terms
                    </li>
                    <li>
                      Not attempt to access the app through unauthorized means
                      or automated systems
                    </li>
                    <li>
                      Not interfere with or disrupt the app or servers/networks
                      connected to the app
                    </li>
                    <li>
                      Not attempt to gain unauthorized access to any portion of
                      the app, other user accounts, or backend systems
                    </li>
                    <li>
                      Comply with all applicable local, state, national, and
                      international laws
                    </li>
                    <li>
                      Respect the intellectual property rights of Stars Group
                      and featured brands
                    </li>
                    <li>
                      Not use the app to transmit viruses, malware, or other
                      malicious code
                    </li>
                    <li>
                      Not engage in any activity that could harm, disable, or
                      impair the app or negatively affect other users
                    </li>
                    <li>
                      Not scrape, copy, or harvest content from the app for
                      commercial purposes
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    5. Content and Intellectual Property
                  </h2>
                  <div className="space-y-3 pl-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        5.1 App Content Ownership
                      </h3>
                      <p className="leading-relaxed">
                        All content displayed in the app, including but not
                        limited to brands, products, featured items, promotional
                        banners, images, text, graphics, logos, and other
                        materials, are owned by Stars Group, our brand partners,
                        or licensed to us. This content is protected by
                        copyright, trademark, and other intellectual property
                        laws.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        5.2 Limited License to Use
                      </h3>
                      <p className="leading-relaxed mb-2">
                        We grant you a limited, non-exclusive, non-transferable,
                        revocable license to access and use the app and its
                        content for personal, non-commercial purposes only. You
                        may not:
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>
                          Copy, reproduce, or distribute app content without
                          permission
                        </li>
                        <li>
                          Modify, adapt, or create derivative works from the app
                          content
                        </li>
                        <li>Use app content for commercial purposes</li>
                        <li>
                          Remove or alter any copyright, trademark, or
                          proprietary notices
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        5.3 User-Generated Content
                      </h3>
                      <p className="leading-relaxed">
                        If you provide feedback, reviews, or other content
                        through the app, you grant Stars Group a worldwide,
                        perpetual, irrevocable, royalty-free license to use,
                        reproduce, modify, and display such content for any
                        purpose related to the app and our services.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    6. Acceptable Use Policy
                  </h2>
                  <p className="leading-relaxed mb-2">
                    You may not use the Stars Group Mobile App to:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      Violate any applicable laws, regulations, or third-party
                      rights
                    </li>
                    <li>
                      Attempt to circumvent app security measures or access
                      restrictions
                    </li>
                    <li>
                      Engage in fraudulent, deceptive, or misleading activities
                    </li>
                    <li>
                      Collect or harvest information from the app using
                      automated means
                    </li>
                    <li>
                      Reverse engineer, decompile, disassemble, or attempt to
                      extract source code from the app
                    </li>
                    <li>
                      Use automated systems, bots, or scripts to access the app
                    </li>
                    <li>
                      Overload, spam, or attempt to disrupt app functionality
                    </li>
                    <li>
                      Remove, obscure, or alter any proprietary notices,
                      branding, or labels
                    </li>
                    <li>
                      Impersonate Stars Group, brand partners, or other users
                    </li>
                  </ul>
                  <p className="leading-relaxed mt-2">
                    Violation of this Acceptable Use Policy may result in
                    immediate suspension or termination of your account and
                    access to the app.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    7. Intellectual Property Rights
                  </h2>
                  <p className="leading-relaxed">
                    The Stars Group Mobile App, including its design, features,
                    functionality, user interface, and all related intellectual
                    property rights, is owned by Stars Group and is protected by
                    international copyright, trademark, patent, trade secret,
                    and other intellectual property laws.
                  </p>
                  <p className="leading-relaxed mt-2">
                    You may not copy, modify, distribute, sell, or lease any
                    part of the app, nor may you reverse engineer or attempt to
                    extract the source code of our software, unless expressly
                    permitted by law or you have our written permission.
                  </p>
                  <p className="leading-relaxed mt-2">
                    All trademarks, service marks, logos, brand names, and trade
                    names displayed in the app are proprietary to Stars Group,
                    our brand partners, or their respective owners. Use of these
                    marks without express permission is strictly prohibited.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    8. App Availability and Modifications
                  </h2>
                  <div className="space-y-3 pl-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        8.1 App Availability
                      </h3>
                      <p className="leading-relaxed">
                        We strive to provide reliable and continuous app access.
                        However, we do not guarantee that the app will be
                        uninterrupted, timely, secure, or error-free. The app
                        may be unavailable due to maintenance, updates, server
                        issues, or circumstances beyond our control. Your access
                        may also depend on your device, operating system, and
                        internet connection.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        8.2 Updates and Modifications
                      </h3>
                      <p className="leading-relaxed">
                        We reserve the right to modify, update, suspend, or
                        discontinue any aspect of the app at any time, with or
                        without notice. This includes adding, removing, or
                        changing features, brands, products, or promotional
                        content. We may also require you to install app updates
                        to continue using the app. We may impose limits on
                        certain features or restrict access to parts or all of
                        the app without liability.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    9. Limitation of Liability
                  </h2>
                  <p className="leading-relaxed mb-2">
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, STARS GROUP AND ITS
                    AFFILIATES, OFFICERS, EMPLOYEES, AGENTS, BRAND PARTNERS, AND
                    LICENSORS SHALL NOT BE LIABLE FOR:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      Any indirect, incidental, special, consequential, or
                      punitive damages
                    </li>
                    <li>
                      Loss of profits, revenue, data, or business opportunities
                    </li>
                    <li>App interruptions, outages, or delays</li>
                    <li>
                      Errors, mistakes, or inaccuracies in brand, product, or
                      promotional content
                    </li>
                    <li>
                      Unauthorized access to or use of our servers and/or
                      personal information
                    </li>
                    <li>
                      Any damages arising from your use or inability to use the
                      app
                    </li>
                    <li>
                      Issues related to products or services offered by
                      third-party brands featured in the app
                    </li>
                  </ul>
                  <p className="leading-relaxed mt-2">
                    IN NO EVENT SHALL STARS GROUP'S TOTAL LIABILITY EXCEED THE
                    AMOUNT YOU PAID TO STARS GROUP IN THE TWELVE (12) MONTHS
                    PRECEDING THE EVENT GIVING RISE TO LIABILITY, OR ONE HUNDRED
                    DOLLARS ($100), WHICHEVER IS GREATER. IF THE APP IS FREE,
                    OUR LIABILITY IS LIMITED TO THE MAXIMUM EXTENT PERMITTED BY
                    LAW.
                  </p>
                  <p className="leading-relaxed mt-2">
                    Some jurisdictions do not allow the exclusion or limitation
                    of certain damages, so some of the above limitations may not
                    apply to you.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    10. Indemnification
                  </h2>
                  <p className="leading-relaxed">
                    You agree to indemnify, defend, and hold harmless Stars
                    Group, its affiliates, officers, directors, employees,
                    agents, brand partners, and licensors from and against any
                    claims, liabilities, damages, losses, costs, expenses, or
                    fees (including reasonable attorneys' fees) arising from:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Your use or misuse of the app</li>
                    <li>Your violation of these Terms</li>
                    <li>Your violation of any rights of another party</li>
                    <li>Any content you submit or share through the app</li>
                    <li>Any breach of your representations and warranties</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    11. Termination
                  </h2>
                  <div className="space-y-3 pl-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        11.1 Termination by You
                      </h3>
                      <p className="leading-relaxed">
                        You may stop using the app at any time by uninstalling
                        it from your device. If you have an account, you may
                        delete it by contacting us or using the account deletion
                        features within the app.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        11.2 Termination by Us
                      </h3>
                      <p className="leading-relaxed mb-2">
                        We may suspend or terminate your account and access to
                        the app at any time, with or without notice, for:
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Violation of these Terms or our policies</li>
                        <li>Fraudulent, abusive, or illegal activity</li>
                        <li>Extended periods of inactivity</li>
                        <li>Any other reason at our sole discretion</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        11.3 Effect of Termination
                      </h3>
                      <p className="leading-relaxed">
                        Upon termination, your right to access and use the app
                        will immediately cease. We may delete your account data
                        and preferences, though we may retain certain
                        information as required by law or for legitimate
                        business purposes. Sections of these Terms that by their
                        nature should survive termination will survive,
                        including intellectual property provisions, disclaimers,
                        and limitations of liability.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    12. Disclaimer of Warranties
                  </h2>
                  <p className="leading-relaxed">
                    THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT
                    WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING
                    BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY,
                    FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND
                    NON-INFRINGEMENT. STARS GROUP DOES NOT WARRANT THAT:
                  </p>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>The app will meet your requirements or expectations</li>
                    <li>
                      The app will be uninterrupted, timely, secure, or
                      error-free
                    </li>
                    <li>
                      The information about brands, products, or offers will be
                      accurate, complete, or up-to-date
                    </li>
                    <li>Any errors or bugs in the app will be corrected</li>
                    <li>
                      The app will be compatible with all devices or operating
                      systems
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    13. Changes to These Terms
                  </h2>
                  <p className="leading-relaxed">
                    We reserve the right to modify these Terms at any time. When
                    we make material changes, we will notify you by updating the
                    "Last Updated" date at the top of these Terms and, where
                    appropriate, provide additional notice such as push
                    notification, email notification, or an in-app alert.
                  </p>
                  <p className="leading-relaxed mt-2">
                    Your continued use of the app after any changes indicates
                    your acceptance of the updated Terms. If you do not agree to
                    the modified Terms, you must stop using the app and
                    uninstall it from your device.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    14. Governing Law and Dispute Resolution
                  </h2>
                  <p className="leading-relaxed">
                    These Terms shall be governed by and construed in accordance
                    with the laws of the jurisdiction in which Stars Group
                    operates, without regard to its conflict of law provisions.
                  </p>
                  <p className="leading-relaxed mt-2">
                    Any disputes arising out of or relating to these Terms or
                    the service shall be resolved through binding arbitration in
                    accordance with the rules of the applicable arbitration
                    authority, except where prohibited by law. You agree to
                    waive any right to a jury trial or to participate in a class
                    action.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    15. General Provisions
                  </h2>
                  <div className="space-y-2">
                    <p className="leading-relaxed">
                      <strong>Severability:</strong> If any provision of these
                      Terms is found to be invalid or unenforceable, the
                      remaining provisions will remain in full force and effect.
                    </p>
                    <p className="leading-relaxed">
                      <strong>Waiver:</strong> No waiver of any term of these
                      Terms shall be deemed a further or continuing waiver of
                      such term or any other term.
                    </p>
                    <p className="leading-relaxed">
                      <strong>Assignment:</strong> You may not assign or
                      transfer these Terms or your rights under these Terms
                      without our prior written consent. We may assign our
                      rights and obligations without restriction.
                    </p>
                    <p className="leading-relaxed">
                      <strong>Entire Agreement:</strong> These Terms, together
                      with our Privacy Policy, constitute the entire agreement
                      between you and Stars Group regarding the app.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">
                    16. Contact Information
                  </h2>
                  <p className="leading-relaxed mb-2">
                    If you have any questions, concerns, or comments about these
                    Terms and Conditions, please contact us at:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md mt-3">
                    <p className="leading-relaxed">
                      <strong>Stars Group CMS</strong>
                      <br />
                      Email: support@stars.com.jo
                      <br />
                      Phone: +962 64000064
                    </p>
                  </div>
                </section>

                <section className="border-t pt-6 mt-8">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    By downloading, installing, accessing, and using the Stars
                    Group Mobile App, you acknowledge that you have read,
                    understood, and agree to be bound by these Terms and
                    Conditions. If you do not agree to these Terms, you must not
                    download, install, or use the app.
                  </p>
                </section>
              </div> */}
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default TermsAndConditions;
