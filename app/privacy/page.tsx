'use client';

import Link from 'next/link';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </h1>
          <p className="text-slate-600 mb-8">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-slate-700 mb-12 leading-relaxed">
            This Privacy Policy describes how <strong>AI-Powered Voice & Chatbot Marketplace with Task Management System</strong> (&quot;App&quot;, &quot;Platform&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) collects, uses, stores, and protects user information.
            <br /><br />
            By using the App, you agree to the practices described in this Privacy Policy.
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">1. Information We Collect</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">1.1 Personal Information</h3>
                  <p className="text-slate-700 mb-2">We may collect:</p>
                  <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                    <li>Name, email address, phone number</li>
                    <li>Login credentials (encrypted)</li>
                    <li>Profile details voluntarily provided by users</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">1.2 Device & Technical Information</h3>
                  <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                    <li>Device type, OS version</li>
                    <li>App usage logs</li>
                    <li>IP address (for security and analytics)</li>
                    <li>Crash and performance diagnostics</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">1.3 Location Data</h3>
                  <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                    <li>GPS-based location is used <strong>only</strong> for nearby seller discovery</li>
                    <li>Location access is optional and can be disabled by the user</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">1.4 Voice, Chat & AI Data</h3>
                  <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                    <li>Voice inputs processed via speech-to-text services</li>
                    <li>Chat messages used for AI responses and task execution</li>
                    <li>AI conversation memory (short-term and long-term summaries)</li>
                    <li>Voice data is processed temporarily and not stored as raw audio unless required for system improvement or debugging.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">1.5 Uploaded Content</h3>
                  <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                    <li>Images, documents, files shared via chatbot or marketplace</li>
                    <li>OCR-extracted data from documents (RFE intelligence)</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">2. How We Use Information</h2>
              <p className="text-slate-700 mb-3">We use collected data to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Authenticate users securely</li>
                <li>Enable task management and reminders</li>
                <li>Power AI chatbot conversations</li>
                <li>Provide voice-based interactions</li>
                <li>Facilitate marketplace buying/selling</li>
                <li>Enable chat and video calling</li>
                <li>Improve AI accuracy and user experience</li>
                <li>Moderate content and prevent abuse</li>
                <li>Generate analytics and performance insights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">3. AI & Third-Party Services</h2>
              <p className="text-slate-700 mb-3">We integrate third-party services including but not limited to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4 mb-4">
                <li>OpenAI APIs</li>
                <li>Sarvam AI APIs</li>
                <li>Whisper Speech Recognition</li>
                <li>OCR and image recognition services</li>
                <li>Cloud infrastructure providers (AWS / Firebase)</li>
              </ul>
              <p className="text-slate-700">
                These services process data <strong>only for intended functionality</strong> and comply with their respective privacy standards.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">4. Data Storage & Security</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>All sensitive data is encrypted at rest and in transit</li>
                <li>Role-based access controls are enforced</li>
                <li>AI memory is token-optimized and anonymized where applicable</li>
                <li>Secure databases (PostgreSQL, MongoDB, Vector DBs)</li>
                <li>Despite best practices, no system is 100% secure. Users acknowledge this inherent risk.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">5. Data Sharing & Disclosure</h2>
              <p className="text-slate-700 mb-3">
                We <strong>do not sell</strong> user data.
                <br /><br />
                Data may be shared:
              </p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>With AI service providers strictly for functionality</li>
                <li>When legally required by law enforcement</li>
                <li>To prevent fraud, abuse, or security threats</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">6. User Rights</h2>
              <p className="text-slate-700 mb-3">Users have the right to:</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Access their data</li>
                <li>Update or delete profile information</li>
                <li>Disable location access</li>
                <li>Request data deletion (subject to legal obligations)</li>
              </ul>
              <p className="text-slate-700 mt-4">
                Requests can be made via the App or support channel.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">7. Data Retention</h2>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Data is retained only as long as required for service delivery</li>
                <li>AI memory summaries may persist for enhanced user experience</li>
                <li>Users may request deletion of non-essential data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">8. Children&apos;s Privacy</h2>
              <p className="text-slate-700">
                This App is <strong>not intended for users under 18 years.</strong> We do not knowingly collect data from minors.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">9. Changes to Privacy Policy</h2>
              <p className="text-slate-700">
                We may update this policy periodically. Continued use of the App implies acceptance of updated terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">10. Contact Information</h2>
              <p className="text-slate-700">
                For privacy-related concerns: <br />
                Email: <a href="mailto:Smulaka@gmail.com" className="text-purple-600 hover:text-purple-700 underline">Smulaka@gmail.com</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
