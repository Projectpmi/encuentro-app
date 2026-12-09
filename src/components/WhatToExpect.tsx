import { IconFaceToFace, IconManyDates, IconRelax, IconYouDecide } from "@/components/icons";

const benefits = [
  {
    title: "Varias citas en una noche",
    description:
      "Conoce diferentes personas sin pasar semanas intercambiando mensajes en una app.",
    icon: IconManyDates,
  },
  {
    title: "Conversaciones cara a cara",
    description:
      "Descubre desde el primer momento si existe química. Una conversación real dice más que un perfil.",
    icon: IconFaceToFace,
  },
  {
    title: "Un ambiente relajado",
    description:
      "Disfruta de una experiencia diferente, con buenas conversaciones y un anfitrión que coordina la dinámica.",
    icon: IconRelax,
  },
  {
    title: "Tú decides",
    description:
      "Si te gustaría volver a ver a alguien y esa persona también quiere conocerte mejor, los ponemos en contacto con su autorización.",
    icon: IconYouDecide,
  },
];

export function WhatToExpect() {
  return (
    <section id="que-te-espera" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            ¿Qué te espera en Encuentro?
          </h2>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <benefit.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-stone-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
