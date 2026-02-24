'use client';

import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition-colors"
        >
          <i className="ri-arrow-left-line"></i>
          <span>Back to Home</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-slate-600 mb-8">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-slate-700 mb-12 leading-relaxed">
            These Terms &amp; Conditions (&quot;Terms&quot;) govern the access and use of the <strong>AI-Powered Voice &amp; Chatbot Marketplace with Task Management System</strong> (&quot;App&quot;, &quot;Platform&quot;, &quot;Service&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;).
            <br /><br />
            By downloading, accessing, or using this App, you agree to be bound by these Terms. If you do not agree, you must discontinue use immediately.
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">1. Nature of the Platform</h2>
              <p className="text-slate-700 mb-3">The App is a <strong>technology platform</strong> that provides:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4 mb-4">
                <li>Task management with AI-based reminders</li>
                <li>AI-powered voice and chatbot interactions</li>
                <li>A marketplace for buying and selling products</li>
                <li>Chat and video communication tools</li>
              </ul>
              <p className="text-slate-700">
                The Platform <strong>does not act as a buyer, seller, agent, broker, or service provider</strong> for marketplace transactions.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">2. User Eligibility</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Users must be <strong>18 years or older</strong></li>
                <li>Users must provide accurate and complete information</li>
                <li>Users are responsible for maintaining account confidentiality</li>
                <li>We reserve the right to suspend or terminate accounts that provide false or misleading information.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">3. User Responsibilities</h2>
              <p className="text-slate-700 mb-3">Users agree to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Use the App only for lawful purposes</li>
                <li>Not misuse AI, voice, chat, or marketplace features</li>
                <li>Not upload illegal, abusive, defamatory, or misleading content</li>
                <li>Not attempt to exploit, hack, or reverse-engineer the App</li>
                <li>Comply with all applicable laws and regulations</li>
              </ul>
              <p className="text-slate-700 mt-4">
                Any misuse may result in immediate suspension or termination.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">4. Marketplace Disclaimer</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>The App only facilitates interaction between buyers and sellers</li>
                <li>We <strong>do not guarantee</strong> product quality, pricing, delivery, or authenticity</li>
                <li>All transactions, negotiations, and disputes are strictly between users</li>
                <li>Reviews and ratings are user-generated and not verified by us</li>
                <li>We are <strong>not liable</strong> for financial loss, fraud, or disputes arising from marketplace transactions.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">5. AI, Voice & Chatbot Disclaimer</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>AI responses are automated and may not always be accurate</li>
                <li>AI does <strong>not provide legal, medical, or financial advice</strong></li>
                <li>Users must independently verify important information</li>
                <li>AI memory is optimized and may summarize conversations</li>
                <li>Voice and chat interactions may be processed using third-party AI services</li>
                <li>The Platform is <strong>not responsible</strong> for decisions made based on AI outputs.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">6. Voice & Data Usage Consent</h2>
              <p className="text-slate-700 mb-3">By using voice or chatbot features, users consent to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Temporary processing of voice and chat data</li>
                <li>AI-based interpretation and contextual memory</li>
                <li>Use of anonymized data for improving system performance</li>
                <li>Raw voice data is not permanently stored unless required for system debugging or improvement.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">7. Payments (If Enabled)</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Payments are processed through third-party gateways (e.g., Stripe, PayPal)</li>
                <li>We do not store payment or card information</li>
                <li>Refunds, chargebacks, and disputes are governed by the payment provider</li>
                <li>We hold no liability for failed or disputed payments</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">8. Service Availability</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Continuous availability is <strong>not guaranteed</strong></li>
                <li>The App depends on internet connectivity and third-party APIs</li>
                <li>Downtime due to maintenance, updates, or external service failure is not liable</li>
                <li>AI response latency may vary depending on service providers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">9. Limitation of Liability</h2>
              <p className="text-slate-700 mb-3">
                To the maximum extent permitted by law, we shall <strong>not be liable</strong> for:
              </p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>AI inaccuracies or misinterpretations</li>
                <li>Marketplace disputes or financial loss</li>
                <li>Data loss due to user error or device issues</li>
                <li>Third-party service failures</li>
                <li>Unauthorized access beyond reasonable security measures</li>
              </ul>
              <p className="text-slate-700 mt-4">
                Use of the App is <strong>entirely at the user&apos;s own risk.</strong>
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">10. Account Suspension & Termination</h2>
              <p className="text-slate-700 mb-3">We reserve the right to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Suspend or terminate accounts without prior notice</li>
                <li>Remove content that violates these Terms</li>
                <li>Restrict access in case of suspected misuse or legal risk</li>
                <li>Termination does not limit our legal rights.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">11. Intellectual Property Rights</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>All software, UI, AI workflows, and platform logic are proprietary</li>
                <li>Users retain ownership of content they upload</li>
                <li>Users grant us a limited license to process content for service delivery</li>
                <li>Unauthorized copying or distribution is prohibited</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">12. Governing Law & Jurisdiction</h2>
              <p className="text-slate-700">
                These Terms shall be governed by the laws of <strong>India</strong>, unless otherwise agreed in writing. Courts of competent jurisdiction shall have exclusive authority.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">13. Modifications to Terms</h2>
              <p className="text-slate-700">
                We may update these Terms at any time. Continued use of the App after updates constitutes acceptance.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">14. Contact Information</h2>
              <p className="text-slate-700">
                For legal or support inquiries: <br />
                Email: <a href="mailto:Smulaka@gmail.com" className="text-purple-600 hover:text-purple-700 underline">Smulaka@gmail.com</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
