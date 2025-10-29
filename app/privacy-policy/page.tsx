import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        
        <div className="prose max-w-none">
          <h2 className="text-xl font-semibold mt-6 mb-3">1. Information We Collect</h2>
          <p className="mb-4">
            We collect information you provide directly to us, such as when you create an account, 
            update your profile, or communicate with us.
          </p>

          <h2 className="text-xl font-semibold mt-6 mb-3">2. How We Use Your Information</h2>
          <p className="mb-4">
            We use the information we collect to provide, maintain, and improve our services, 
            communicate with you, and develop new features.
          </p>

          <h2 className="text-xl font-semibold mt-6 mb-3">3. Data Deletion</h2>
          <p className="mb-4">
            You can request to delete your account and all associated data by visiting our 
            <Link href="/delete-account" className="text-blue-600 hover:underline ml-1">
              Data Deletion Page
            </Link>.
          </p>

          <h2 className="text-xl font-semibold mt-6 mb-3">4. Contact Us</h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p>
            <a href="mailto:privacy@yourdomain.com" className="text-blue-600 hover:underline">
              privacy@yourdomain.com
            </a>
          </p>
        </div>

        <div className="mt-8 pt-6 border-t">
          <Link 
            href="/"
            className="text-blue-600 hover:underline"
          >
            ← Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
