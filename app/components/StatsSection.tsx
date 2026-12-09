export default function StatsSection() {
  const stats = [
    {
      value: "28+",
      label: "років досвіду",
    },
    {
      value: "500+",
      label: "реалізованих об'єктів",
    },
    
    {
      value: "100%",
      label: "супровід проєкту",
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white px-2 py-5 text-center shadow-sm md:rounded-3xl md:p-8"
            >
              <div className="text-3xl font-bold text-sky-900 md:text-5xl">
                {stat.value}
              </div>

              <div className="mt-2 text-sm leading-5 text-slate-600 md:mt-3 md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}