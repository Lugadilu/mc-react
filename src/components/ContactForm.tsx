import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import Button from './Button';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-navy-900 dark:text-white">Name</label>
          <input
            type="text"
            required
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent dark:border-navy-700 dark:bg-navy-800 dark:text-white"
            placeholder="Tell Max"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-navy-900 dark:text-white">Email</label>
          <input
            type="email"
            required
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent dark:border-navy-700 dark:bg-navy-800 dark:text-white"
            placeholder="mc@company.com"
          />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-navy-900 dark:text-white">Subject</label>
        <input
          type="text"
          required
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          placeholder="Project Inquiry"
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-navy-900 dark:text-white">Message</label>
        <textarea
          required
          rows={5}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          placeholder="Tell us about your project..."
        />
      </div>
      <Button type="submit" variant="primary" className="w-full md:w-auto">
        {submitted ? (
          <>
            <CheckCircle className="h-5 w-5" /> Message Sent
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> Send Message
          </>
        )}
      </Button>
    </form>
  );
}