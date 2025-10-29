import Link from 'next/link';

export default function DeleteAccount() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center">Account Deletion</h1>
        <p className="text-gray-600 text-center">
          To delete your account and all associated data, please contact our support team at:
        </p>
        <div className="text-center">
          <a 
            href="mailto:support@yourdomain.com" 
            className="text-blue-600 hover:underline"
          >
            support@yourdomain.com
          </a>
        </div>
        <div className="mt-6 text-center">
          <Link 
            href="/"
            className="text-blue-600 hover:underline"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
