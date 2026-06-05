import Counter from '@/components/Counter';

export default function StatsCounter() {
  return (
    <section className="border-y border-slate-100 bg-white py-12 dark:border-navy-800 dark:bg-navy-950">
      <div className="container-custom">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: 250, suffix: '+', label: 'Projects Delivered' },
            { value: 50,  suffix: '+', label: 'IT Experts' },
            { value: 15,  suffix: '+', label: 'Years Experience' },
            { value: 98,  suffix: '%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
