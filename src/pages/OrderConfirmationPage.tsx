import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export function OrderConfirmationPage() {
  const orderNumber = `LUM-${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-4xl font-serif text-[#050303] mb-4">
            Thank You for Your Order!
          </h1>

          <p className="text-lg text-[#6E6D6D] mb-8">
            Your order has been successfully placed and will be processed shortly.
          </p>

          <div className="bg-[#F0EFEE] rounded-lg p-6 mb-8">
            <p className="text-sm text-[#6E6D6D] mb-2">Order Number</p>
            <p className="text-2xl font-serif text-[#050303]">{orderNumber}</p>
          </div>

          <div className="space-y-4 mb-8 text-left">
            <div className="flex items-start">
              <span className="text-[#93634A] mr-3">✓</span>
              <p className="text-[#6E6D6D]">
                A confirmation email has been sent to your email address
              </p>
            </div>
            <div className="flex items-start">
              <span className="text-[#93634A] mr-3">✓</span>
              <p className="text-[#6E6D6D]">
                Your jewelry will be carefully packaged with complimentary gift wrapping
              </p>
            </div>
            <div className="flex items-start">
              <span className="text-[#93634A] mr-3">✓</span>
              <p className="text-[#6E6D6D]">
                Certificate of authenticity included with your order
              </p>
            </div>
            <div className="flex items-start">
              <span className="text-[#93634A] mr-3">✓</span>
              <p className="text-[#6E6D6D]">
                Expected delivery: 5-7 business days
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#93634A] text-white font-medium rounded-lg hover:bg-[#623620] transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#93634A] text-[#93634A] font-medium rounded-lg hover:bg-[#F0EFEE] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
