import Button from './Button';

interface CTASectionProps {
  title: string;
  description: string;
  primaryCta: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
}

export default function CTASection({ title, description, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <section className="bg-navy-900 py-20">
      <div className="container-custom text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to={primaryCta.to} size="lg">{primaryCta.label}</Button>
          {secondaryCta && (
            <Button to={secondaryCta.to} variant="outline" size="lg" className="border-slate-600 text-white hover:border-accent hover:text-accent">
              {secondaryCta.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}