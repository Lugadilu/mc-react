import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="relative flex-grow">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-full border border-navy-700 bg-navy-950 px-6 py-3.5 text-sm text-white outline-none transition-colors focus:border-accent"
          required
        />
      </div>
      <button
        type="submit"
        className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
      >
        {subscribed ? <CheckCircle className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
        <span className="hidden sm:inline">{subscribed ? 'Subscribed' : 'Subscribe'}</span>
      </button>
    </form>
  );
}