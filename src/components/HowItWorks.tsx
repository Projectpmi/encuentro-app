import Image from "next/image";

const steps = [
  {
    number: "1",
    title: "Inscríbete",
    description:
      "Elige tu encuentro y completa un breve formulario. Te contactaremos para gestionar tu reserva.",
  },
  {
    number: "2",
    title: "Llega y conversa",
    description:
      "Nuestro anfitrión te recibe y te explica la dinámica. Te sientas con una persona y tienes unos minutos para conocerla.",
  },
  {
    number: "3",
    title: "Cambia de persona",
    description:
      "Cuando termina el tiempo, comienza una nueva conversación. Así conoces a varias personas durante la noche.",
  },
  {
    number: "4",
    title: "Tú decides",
    description:
      "Al finalizar, indícanos de forma privada a quién te gustaría volver a ver. Si el interés es mutuo, compartimos sus datos de contacto con autorización.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-stone-50 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl lg:aspect-auto lg:h-[32rem]">
          <Image
            src="/images/social-conversando.png"
            alt="Personas solteras conversando en un ambiente social elegante"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Cómo funciona
          </h2>

          <p className="mt-4 text-stone-600">
            El Speed Dating es una forma sencilla y divertida de conocer a
            varias personas en una sola noche.
          </p>

          <div className="mt-10 space-y-8">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-5">
                <span className="font-display text-lg font-semibold text-rose-600">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-semibold text-stone-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-stone-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm font-medium text-stone-700">
            ¿Hay química? ¡Genial!
            <br />
            ¿No la hay? Has disfrutado de una noche diferente.
          </p>
        </div>
      </div>
    </section>
  );
}
