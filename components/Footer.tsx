'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <Image 
                src="https://public.readdy.ai/ai/img_res/89c03588-0b8e-45dd-b56d-38baa9caf200.png" 
                alt="Qusaro Logo" 
                className="h-10 w-auto brightness-0 invert"
                width={100}
                height={40}
              />
            </div>
            <p className="text-slate-400 text-sm">
              AI-Powered Voice & Chatbot Marketplace with Task Management System
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Technology
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Qusaro. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a 
              href="mailto:Smulaka@gmail.com" 
              className="text-slate-400 hover:text-white transition-colors text-sm"
            >
              <i className="ri-mail-line mr-2"></i>
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
