import LeadCta from "../components/LeadCta";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LeadCta
        title="Підберемо систему під ваш об'єкт"
        text="Розрахуємо кількість матеріалів, запропонуємо аналоги під бюджет і акустичні вимоги, організуємо доставку по Україні."
        sample
      />
    </>
  );
}
