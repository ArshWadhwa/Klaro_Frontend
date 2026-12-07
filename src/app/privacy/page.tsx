import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Klaro',
  description: 'Privacy Policy for Klaro student project collaboration and AI study workspace.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Klaro
        </Link>

        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-white tracking-tight">Privacy Policy</h1>
            <p className="text-xs text-zinc-400 mt-0.5">Last updated: December 2026</p>
          </div>
        </div>

        <div className="bg-[#121215] border border-zinc-800/80 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
            <p>
              Klaro only collects and stores the minimum information required for your student workspace:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>
                <strong className="text-zinc-200">Account Information:</strong> Your name and email address
                (provided during sign-up or via Google Sign-In) solely for authentication and identifying you in project groups.
              </li>
              <li>
                <strong className="text-zinc-200">Study Notes &amp; Project Data:</strong> Documents, PDFs,
                chat messages, groups, and tasks that you explicitly upload or create inside your workspace.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-white">2. How We Use Your Data</h2>
            <p className="text-zinc-400">
              Your name, email, and uploaded study notes are used strictly to power your account, enable
              real-time collaboration with your project group, and provide AI-assisted document Q&amp;A. We
              do not sell your personal information or share your study notes with third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-white">3. Data Control &amp; Deletion</h2>
            <p className="text-zinc-400">
              You can delete any uploaded document or leave project groups at any time directly from your
              Klaro dashboard.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
