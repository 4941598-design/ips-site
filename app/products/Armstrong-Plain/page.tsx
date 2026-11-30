import Image from "next/image";
import type { Metadata } from "next";
 
export const metadata: Metadata = {
title:
"Стельова плита Armstrong Plain 600×600×15 мм | Board, Tegular 24, MicroLook",
description:
"Стельова плита Armstrong Plain 600×600×15 мм з гладкою білою поверхнею. Варіанти кромки Board, Tegular 24 та MicroLook. Вологостійкість до 95%, світловідбиття до 88%, клас пожежної безпеки КМ1.",
};
 
export default function ArmstrongPlainPage() {
const specifications = [
["Бренд", "Armstrong (Knauf Ceiling Solutions)"],
["Розмір", "600 × 600 мм"],
["Фактичний розмір", "595 × 595 мм"],
["Товщина", "15 мм"],
["Матеріал", "Тверде мінеральне волокно"],
["Поверхня", "Гладка без перфорації"],
["Колір", "Білий (RAL 9010)"],
["Світловідбиття", "87–88%"],
["Вологостійкість", "До 95% RH"],
["Звукопоглинання", "0,15–0,20"],
["Звукоізоляція", "34–37 дБ"],
["Теплопровідність", "0,052–0,060 Вт/(м·К)"],
["Пожежна безпека", "A2-s1, d0 (КМ1)"],
["Типи кромки", "Board / Tegular 24 / MicroLook"],
["Підвісні системи", "Т-24, Т-15"],
];
 
const advantages = [
"Гладка біла поверхня без перфорації",
"Світловідбиття до 88%",
"Вологостійкість до 95% RH",
"Висока довговічність та стабільність геометрії",
"Клас пожежної безпеки A2-s1, d0 (КМ1)",
"Простий монтаж та обслуговування",
"Сумісність із системами Т-24 та Т-15",
"Акустичний комфорт для робочих просторів",
];
 
const applications = [
"Офісні центри",
"Бізнес-комплекси",
"Конференц-зали",
"Переговорні кімнати",
"Торговельні центри",
"Шоуруми",
"Готелі",
"Ресторани",
"Навчальні заклади",
"Медичні установи",
"Адміністративні будівлі",
];
 
return (
<main className="container mx-auto px-4 py-10">
<div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
<div>
<h1 className="text-4xl font-bold mb-6">
Стельова плита Armstrong Plain 600×600×15 мм
</h1>
 
<p className="text-lg text-gray-700 mb-6">
Armstrong Plain — серія високоякісних мінераловолокнистих плит для
підвісних стель із гладкою білою поверхнею без перфорації. Плити
поєднують сучасний дизайн, високу вологостійкість та відповідність
сучасним вимогам пожежної безпеки.
</p>
 
<p className="text-gray-700">
Лінійка включає три варіанти кромки: Board, Tegular 24 та MicroLook.
Це дозволяє реалізувати як класичні стельові рішення, так і сучасні
дизайнерські інтер'єри з мінімально видимим каркасом.
</p>
</div>
 
<div className="relative h-[450px] rounded-xl overflow-hidden border">
<Image
src="/images/products/knauf/Armstrong-Plain.jpg"
alt="Armstrong Plain"
fill
className="object-cover"
/>
</div>
</div>
 
<section className="mb-16">
<h2 className="text-3xl font-bold mb-6">Основні переваги</h2>
 
<div className="grid md:grid-cols-2 gap-4">
{advantages.map((item) => (
<div
key={item}
className="border rounded-lg p-4 bg-gray-50"
>
✓ {item}
</div>
))}
</div>
</section>
 
<section className="mb-16">
<h2 className="text-3xl font-bold mb-6">Варіанти кромки</h2>
 
<div className="grid md:grid-cols-3 gap-6">
<div className="border rounded-xl p-6">
<h3 className="font-semibold text-xl mb-3">Board</h3>
<p>
Пряма кромка для класичних підвісних стель. Формує рівну та
акуратну поверхню.
</p>
</div>
 
<div className="border rounded-xl p-6">
<h3 className="font-semibold text-xl mb-3">Tegular 24</h3>
<p>
Ступінчаста кромка для систем Т-24. Частково приховує каркас і
створює виразний архітектурний рельєф.
</p>
</div>
 
<div className="border rounded-xl p-6">
<h3 className="font-semibold text-xl mb-3">
MicroLook (Tegular 15)
</h3>
<p>
Рішення для дизайнерських систем Т-15 з мінімально видимим
каркасом та преміальним виглядом стелі.
</p>
</div>
</div>
</section>
 
<section className="mb-16">
<h2 className="text-3xl font-bold mb-6">
Технічні характеристики
</h2>
 
<div className="overflow-hidden border rounded-xl">
<table className="w-full">
<tbody>
{specifications.map(([label, value]) => (
<tr key={label} className="border-b">
<td className="font-medium p-4 bg-gray-50 w-1/3">
{label}
</td>
<td className="p-4">{value}</td>
</tr>
))}
</tbody>
</table>
</div>
</section>
 
<section className="mb-16">
<h2 className="text-3xl font-bold mb-6">
Сфери застосування
</h2>
 
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
{applications.map((item) => (
<div
key={item}
className="border rounded-lg p-4"
>
{item}
</div>
))}
</div>
</section>
 
<section>
<h2 className="text-3xl font-bold mb-6">Опис продукту</h2>
 
<div className="space-y-4 text-gray-700">
<p>
Armstrong Plain 600×600×15 мм від Knauf Ceiling Solutions є
універсальним рішенням для облаштування підвісних стель у
комерційних, адміністративних та громадських приміщеннях.
</p>
 
<p>
Завдяки гладкій поверхні без перфорації плита забезпечує сучасний
мінімалістичний зовнішній вигляд та високий рівень світловідбиття,
що сприяє покращенню освітленості приміщень і зниженню витрат на
освітлення.
</p>
 
<p>
Вологостійкість до 95%, високі показники пожежної безпеки та
довговічність роблять Armstrong Plain ефективним рішенням для
офісів, навчальних закладів, медичних центрів, торговельних об'єктів
та інших громадських просторів.
</p>
</div>
</section>
</main>
);
}
