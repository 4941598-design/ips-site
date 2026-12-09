import LeadCta from "../components/LeadCta";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LeadCta
        title="Плануєте схожий об’єкт?"
        text="Розкажіть про приміщення — підберемо стелі, акустику та освітлення і підготуємо прорахунок."
      />
    </>
  );
}
