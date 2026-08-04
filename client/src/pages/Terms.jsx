import React, { useState, useEffect } from 'react';

/**
 * Terms – fully responsive Terms & Conditions page
 * Features: structured legal sections, sticky/anchor navigation, last updated date
 * Assumes Tailwind CSS is available in the project
 */
const Terms = () => {
  const [activeSection, setActiveSection] = useState('');

  const lastUpdated = 'August 4, 2026';

  const sections = [
    { id: 'introduction', title: '1. Introduction' },
    { id: 'acceptance', title: '2. Acceptance of Terms' },
    { id: 'responsibilities', title: '3. User Responsibilities' },
    { id: 'intellectual-property', title: '4. Intellectual Property Rights' },
    { id: 'prohibited', title: '5. Prohibited Activities' },
    { id: 'liability', title: '6. Limitation of Liability' },
    { id: 'termination', title: '7. Termination Policy' },
    { id: 'third-party', title: '8. Third-Party Links' },
    { id: 'changes', title: '9. Changes to Terms' },
    { id: 'contact', title: '10. Contact Information' },
  ];

  // Highlight active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
            Terms & Conditions
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Please read these terms carefully before using our platform.
          </p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Last Updated:{' '}
            <span className="font-medium text-slate-700 dark:text-slate-200">
              {lastUpdated}
            </span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sticky Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-5">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Quick Navigation
              </h2>
              <nav className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-150 ${
                      activeSection === section.id
                        ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-medium'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-9 space-y-10">
            {/* 1. Introduction */}
            <article
              id="introduction"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                1. Introduction
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  Welcome to our platform. These Terms and Conditions ("Terms")
                  govern your access to and use of our website, services, and
                  any related applications (collectively, the "Service").
                </p>
                <p>
                  By accessing or using the Service, you agree to be bound by
                  these Terms. If you do not agree with any part of these Terms,
                  you must not use the Service.
                </p>
                <p>
                  These Terms apply to all visitors, users, and others who
                  access or use the Service.
                </p>
              </div>
            </article>

            {/* 2. Acceptance of Terms */}
            <article
              id="acceptance"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                2. Acceptance of Terms
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  By creating an account, accessing, browsing, or otherwise
                  using the Service, you acknowledge that you have read,
                  understood, and agree to be bound by these Terms, as well as
                  our Privacy Policy.
                </p>
                <p>
                  If you are using the Service on behalf of an organization, you
                  represent and warrant that you have the authority to bind that
                  organization to these Terms.
                </p>
                <p>
                  We reserve the right to update or modify these Terms at any
                  time. Continued use of the Service after any such changes
                  constitutes your acceptance of the new Terms.
                </p>
              </div>
            </article>

            {/* 3. User Responsibilities */}
            <article
              id="responsibilities"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                3. User Responsibilities
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>As a user of the Service, you agree to:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Provide accurate, current, and complete information when
                    creating an account or interacting with the Service.
                  </li>
                  <li>
                    Maintain the security of your account credentials and notify
                    us immediately of any unauthorized use.
                  </li>
                  <li>
                    Use the Service only for lawful purposes and in accordance
                    with these Terms.
                  </li>
                  <li>
                    Respect the rights of other users and refrain from any form
                    of harassment, abuse, or harmful behavior.
                  </li>
                  <li>
                    Not attempt to gain unauthorized access to any part of the
                    Service, other accounts, or related systems.
                  </li>
                  <li>
                    Comply with all applicable local, national, and
                    international laws and regulations.
                  </li>
                </ul>
              </div>
            </article>

            {/* 4. Intellectual Property Rights */}
            <article
              id="intellectual-property"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                4. Intellectual Property Rights
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  The Service and its original content, features, functionality,
                  design, logos, trademarks, and software are and will remain
                  the exclusive property of the platform owners and its
                  licensors.
                </p>
                <p>
                  You may not copy, modify, distribute, sell, lease, or create
                  derivative works based on any part of the Service without
                  prior written permission.
                </p>
                <p>
                  Any feedback, suggestions, or ideas you submit regarding the
                  Service may be used by us without any obligation to compensate
                  you.
                </p>
                <p>
                  User-generated content remains the property of the respective
                  users. By posting content, you grant us a non-exclusive,
                  worldwide, royalty-free license to use, display, and
                  distribute that content in connection with the Service.
                </p>
              </div>
            </article>

            {/* 5. Prohibited Activities */}
            <article
              id="prohibited"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                5. Prohibited Activities
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  You agree not to engage in any of the following activities:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Using the Service for any illegal or unauthorized purpose.
                  </li>
                  <li>
                    Attempting to interfere with, disrupt, or compromise the
                    security or integrity of the Service.
                  </li>
                  <li>
                    Uploading or transmitting viruses, malware, or any other
                    malicious code.
                  </li>
                  <li>
                    Scraping, data mining, or using automated systems to access
                    the Service without permission.
                  </li>
                  <li>
                    Impersonating another person or entity, or falsely stating
                    your affiliation.
                  </li>
                  <li>
                    Posting content that is defamatory, obscene, harassing,
                    hateful, or otherwise objectionable.
                  </li>
                  <li>
                    Violating the intellectual property or privacy rights of
                    others.
                  </li>
                  <li>
                    Spamming, phishing, or engaging in any form of unsolicited
                    commercial communication.
                  </li>
                </ul>
                <p>
                  Violation of these prohibitions may result in immediate
                  termination of your access to the Service and possible legal
                  action.
                </p>
              </div>
            </article>

            {/* 6. Limitation of Liability */}
            <article
              id="liability"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                6. Limitation of Liability
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  To the maximum extent permitted by applicable law, the Service
                  is provided on an "AS IS" and "AS AVAILABLE" basis, without
                  warranties of any kind, either express or implied.
                </p>
                <p>
                  We do not warrant that the Service will be uninterrupted,
                  secure, or error-free, or that any defects will be corrected.
                </p>
                <p>
                  In no event shall the platform owners, directors, employees,
                  or affiliates be liable for any indirect, incidental, special,
                  consequential, or punitive damages, including but not limited
                  to loss of profits, data, or goodwill, arising out of or
                  related to your use of the Service.
                </p>
                <p>
                  Our total liability for any claims under these Terms shall not
                  exceed the amount you have paid us (if any) in the twelve (12)
                  months preceding the claim.
                </p>
              </div>
            </article>

            {/* 7. Termination Policy */}
            <article
              id="termination"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                7. Termination Policy
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  We may suspend or terminate your access to the Service at any
                  time, with or without cause or notice, for any reason,
                  including but not limited to a breach of these Terms.
                </p>
                <p>
                  Upon termination, your right to use the Service will
                  immediately cease. All provisions of these Terms which by
                  their nature should survive termination shall survive,
                  including ownership provisions, warranty disclaimers, and
                  limitations of liability.
                </p>
                <p>
                  You may terminate your account at any time by discontinuing
                  use of the Service or by contacting us to request account
                  deletion.
                </p>
              </div>
            </article>

            {/* 8. Third-Party Links */}
            <article
              id="third-party"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                8. Third-Party Links
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  The Service may contain links to third-party websites or
                  services that are not owned or controlled by us.
                </p>
                <p>
                  We have no control over, and assume no responsibility for, the
                  content, privacy policies, or practices of any third-party
                  websites or services. You acknowledge and agree that we shall
                  not be responsible or liable for any damage or loss caused by
                  or in connection with the use of any such content, goods, or
                  services available on or through any such websites or
                  services.
                </p>
                <p>
                  We strongly advise you to read the terms and conditions and
                  privacy policies of any third-party websites or services that
                  you visit.
                </p>
              </div>
            </article>

            {/* 9. Changes to Terms */}
            <article
              id="changes"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                9. Changes to Terms
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  We reserve the right, at our sole discretion, to modify or
                  replace these Terms at any time. If a revision is material, we
                  will make reasonable efforts to provide at least 30 days'
                  notice prior to any new terms taking effect.
                </p>
                <p>
                  What constitutes a material change will be determined at our
                  sole discretion. By continuing to access or use the Service
                  after those revisions become effective, you agree to be bound
                  by the revised Terms.
                </p>
                <p>
                  The "Last Updated" date at the top of this page indicates when
                  these Terms were last revised.
                </p>
              </div>
            </article>

            {/* 10. Contact Information */}
            <article
              id="contact"
              className="bg-white dark:bg-slate-800/80 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/60 dark:border-slate-700 p-6 sm:p-8 scroll-mt-28"
            >
              <h2 className="text-2xl font-bold mb-4 text-indigo-700 dark:text-indigo-300">
                10. Contact Information
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-3">
                <p>
                  If you have any questions about these Terms & Conditions,
                  please contact us:
                </p>
                <ul className="list-none space-y-2">
                  <li>
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      Email:
                    </span>{' '}
                    <a
                      href="mailto:legal@example.com"
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      legal@example.com
                    </a>
                  </li>
                  <li>
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      Support:
                    </span>{' '}
                    <a
                      href="mailto:support@example.com"
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      support@example.com
                    </a>
                  </li>
                  <li>
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      Website:
                    </span>{' '}
                    <a
                      href="/contact"
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Contact Us Page
                    </a>
                  </li>
                </ul>
                <p className="pt-2 text-sm text-slate-500 dark:text-slate-400">
                  We aim to respond to all inquiries within 5–7 business days.
                </p>
              </div>
            </article>

            {/* Footer note */}
            <div className="text-center text-sm text-slate-500 dark:text-slate-400 pt-4">
              <p>
                By using our Service, you acknowledge that you have read and
                understood these Terms & Conditions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
