'use client';

import { useState } from 'react';

const faqCategories = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'What is ebusiness+ and who is it for?',
        a: 'ebusiness+ is an all-in-one CRM platform designed for small to medium businesses. It combines contact management, sales automation, marketing tools, and customer support in one easy-to-use platform. Whether you are a startup, agency, or growing business, ebusiness+ helps you manage relationships and close more deals.',
      },
      {
        q: 'How long does it take to set up?',
        a: 'Most users are up and running in under 10 minutes. Our import wizard helps you migrate data from spreadsheets or other CRMs seamlessly. Plus, our onboarding team is available for free setup assistance on Pro and Enterprise plans.',
      },
      {
        q: 'Can I import data from my current CRM?',
        a: 'Yes! We support imports from Salesforce, HubSpot, Pipedrive, Zoho, and many others. You can also upload contacts via CSV or Excel files. All your data, history, and notes transfer over automatically.',
      },
    ],
  },
  {
    category: 'Pricing & Billing',
    questions: [
      {
        q: 'Is there a free trial?',
        a: 'Absolutely! We offer a 14-day free trial with full access to all Pro features. No credit card required to start. You can upgrade, downgrade, or cancel anytime.',
      },
      {
        q: 'What is the difference between plans?',
        a: 'Starter ($29/month): Perfect for small teams, up to 1,000 contacts, basic features. Pro ($66/month billed annually): Best value, unlimited contacts, automation, AI insights. Enterprise (Custom): Unlimited everything, dedicated support, custom integrations.',
      },
      {
        q: 'Can I change plans later?',
        a: 'Yes, you can upgrade or downgrade at any time. When upgrading, you will get immediate access to new features. When downgrading, changes take effect at your next billing cycle.',
      },
      {
        q: 'Do you offer refunds?',
        a: 'We offer a 30-day money-back guarantee on all paid plans. If you are not satisfied, contact us for a full refund—no questions asked.',
      },
    ],
  },
  {
    category: 'Features & Functionality',
    questions: [
      {
        q: 'What integrations do you support?',
        a: 'We integrate with 50+ tools including Gmail, Outlook, Slack, Zapier, QuickBooks, Mailchimp, and more. Our API also allows custom integrations.',
      },
      {
        q: 'Is there a mobile app?',
        a: 'Yes! Our iOS and Android apps let you manage contacts, update deals, and stay connected with your team on the go. All data syncs in real-time across devices.',
      },
      {
        q: 'How does the automation work?',
        a: 'Our visual workflow builder lets you create automated sequences without coding. Set triggers (e.g., "when lead status changes to Qualified") and actions (e.g., "send welcome email" or "create task"). It is like having an extra team member working 24/7.',
      },
      {
        q: 'Can multiple team members use it?',
        a: 'Yes! All plans support team collaboration. Pro and Enterprise plans include unlimited team members, role-based permissions, and activity tracking.',
      },
    ],
  },
  {
    category: 'Security & Support',
    questions: [
      {
        q: 'Is my data secure?',
        a: 'Security is our top priority. We use bank-level 256-bit encryption, SOC 2 Type II certified data centers, and regular security audits. We are GDPR compliant and never sell your data.',
      },
      {
        q: 'Do you offer customer support?',
        a: 'Starter plans include email support (24-48hr response). Pro plans get priority chat support (4hr response). Enterprise includes 24/7 phone support and a dedicated account manager.',
      },
      {
        q: 'What happens if I cancel?',
        a: 'You can export all your data anytime in CSV or Excel format. We keep your data for 30 days after cancellation, then permanently delete it. You own your data—always.',
      },
      {
        q: 'Can I request custom features?',
        a: 'Enterprise customers can request custom features and integrations. We also welcome feature suggestions from all users through our feedback portal. Many of our best features came from user requests!',
      },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400 mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about ebusiness+
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqCategories.map((category, catIndex) => (
            <div key={catIndex}>
              {/* Category Header */}
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <span className="w-8 h-0.5 bg-cyan-500 mr-3"></span>
                {category.category}
              </h3>
              
              {/* Questions */}
              <div className="space-y-4">
                {category.questions.map((item, qIndex) => {
                  const id = `${catIndex}-${qIndex}`;
                  const isOpen = openItems.includes(id);
                  
                  return (
                    <div
                      key={qIndex}
                      className="rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(id)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                      >
                        <span className="font-medium text-white pr-4">{item.q}</span>
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                          <svg
                            className={`w-4 h-4 text-cyan-400 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </span>
                      </button>
                      
                      <div
                        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                      >
                        <div className="px-6 pb-4 text-gray-400 leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-16 text-center p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
          <h3 className="text-xl font-semibold text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-400 mb-6">
            Can not find the answer you are looking for? Our team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-full transition-all"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Chat with Support
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
