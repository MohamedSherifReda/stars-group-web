// Public page (no sign-in), rendered on the server: Meta's "Data deletion instructions URL" and anyone without the
// app can read it without JavaScript. Keep the text in line with what DELETE /users/profile actually erases.

const SUPPORT_EMAIL = 'support@stars.com.jo';

export const meta = () => [
  { title: 'Delete your account and data | Stars Loyalty' },
  {
    name: 'description',
    content: 'How to delete your Stars Loyalty account and what happens to your data.',
  },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-2">{title}</h2>
      <div className="space-y-2 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-3xl space-y-8">
        <article lang="en" dir="ltr" className="rounded-lg bg-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Delete your account and data</h1>

          <Section title="Delete your account in the app">
            <ol className="list-decimal ps-6 space-y-1">
              <li>Open the Stars Loyalty app and sign in.</li>
              <li>Go to your profile and choose <strong>Delete account</strong>.</li>
              <li>Confirm. If your account has a password, you will be asked for it.</li>
            </ol>
            <p>Your account is deleted at once and you are signed out on every device.</p>
          </Section>

          <Section title="Can't use the app?">
            <p>
              Email{' '}
              <a className="text-blue-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>{' '}
              from the email address on your account, or include the phone number registered on it, and ask us to
              delete your account. We will confirm by email once it is done.
            </p>
          </Section>

          <Section title="Signed in with Facebook?">
            <p>
              The data we received from Facebook (your name and email address) is deleted together with your account.
              You can also remove Stars Loyalty from your Facebook account under{' '}
              <strong>Settings &amp; privacy → Settings → Apps and websites</strong>.
            </p>
          </Section>

          <Section title="What is deleted">
            <p>
              Your name, email address, phone number, date of birth, profile photo, password and sign-in details
              (Google, Apple and Facebook), and the devices registered for notifications.
            </p>
          </Section>

          <Section title="What is kept">
            <ul className="list-disc ps-6 space-y-1">
              <li>An anonymous account record with your loyalty history, which no longer identifies you.</li>
              <li>
                A secured, one-way fingerprint of your phone number. It cannot be turned back into the number; it
                only lets us restore your rewards wallet if you register again with the same number.
              </li>
              <li>
                Your rewards wallet is held by our loyalty partner, dSquares. To have it removed as well, email{' '}
                <a className="text-blue-700 underline" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
                .
              </li>
            </ul>
          </Section>
        </article>

        <article lang="ar" dir="rtl" className="rounded-lg bg-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">حذف حسابك وبياناتك</h1>

          <Section title="حذف الحساب من التطبيق">
            <ol className="list-decimal ps-6 space-y-1">
              <li>افتح تطبيق Stars Loyalty وسجّل الدخول.</li>
              <li>
                اذهب إلى ملفك الشخصي واختر <strong>حذف الحساب</strong>.
              </li>
              <li>أكّد الحذف. إذا كان لحسابك كلمة مرور، سيُطلب منك إدخالها.</li>
            </ol>
            <p>يُحذف حسابك فورًا ويتم تسجيل خروجك من جميع الأجهزة.</p>
          </Section>

          <Section title="لا تستطيع استخدام التطبيق؟">
            <p>
              راسلنا على{' '}
              <a className="text-blue-700 underline" href={`mailto:${SUPPORT_EMAIL}`} dir="ltr">
                {SUPPORT_EMAIL}
              </a>{' '}
              من البريد الإلكتروني المسجّل في حسابك، أو اذكر رقم الهاتف المسجّل عليه، واطلب حذف حسابك. سنؤكد لك
              بالبريد الإلكتروني عند الانتهاء.
            </p>
          </Section>

          <Section title="سجّلت الدخول عبر فيسبوك؟">
            <p>
              تُحذف البيانات التي وصلتنا من فيسبوك (اسمك وبريدك الإلكتروني) مع حسابك. ويمكنك أيضًا إزالة Stars
              Loyalty من حسابك على فيسبوك من <strong>الإعدادات والخصوصية ← الإعدادات ← التطبيقات والمواقع</strong>.
            </p>
          </Section>

          <Section title="ما الذي يُحذف">
            <p>
              اسمك، وبريدك الإلكتروني، ورقم هاتفك، وتاريخ ميلادك، وصورتك الشخصية، وكلمة المرور، وبيانات تسجيل الدخول
              (Google وApple وفيسبوك)، والأجهزة المسجّلة لاستقبال الإشعارات.
            </p>
          </Section>

          <Section title="ما الذي نحتفظ به">
            <ul className="list-disc ps-6 space-y-1">
              <li>سجل حساب مجهول الهوية يحتوي على سجل نقاط الولاء، ولا يمكن أن يدل عليك.</li>
              <li>
                بصمة آمنة أحادية الاتجاه لرقم هاتفك، لا يمكن استرجاع الرقم منها، وتُستخدم فقط لاستعادة محفظة المكافآت إذا
                سجّلت من جديد بنفس الرقم.
              </li>
              <li>
                محفظة المكافآت لدى شريكنا في برنامج الولاء dSquares. لحذفها أيضًا راسلنا على{' '}
                <a className="text-blue-700 underline" href={`mailto:${SUPPORT_EMAIL}`} dir="ltr">
                  {SUPPORT_EMAIL}
                </a>
                .
              </li>
            </ul>
          </Section>
        </article>
      </div>
    </main>
  );
}
