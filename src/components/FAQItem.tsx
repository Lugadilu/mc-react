import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem as FAQItemType } from '@/types';

interface FAQItemProps {
  item: FAQItemType;
}

export default function FAQItem({ item }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-white shadow-sm dark:bg-navy-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <span className="text-lg font-semibold text-navy-900 dark:text-white">{item.question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-accent transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="border-t border-slate-100 px-6 py-4 text-slate-600 dark:border-navy-700 dark:text-slate-300">
          {item.answer}
        </p>
      </div>
    </div>
  );
}