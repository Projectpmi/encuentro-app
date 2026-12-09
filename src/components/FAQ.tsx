"use client";

import { useState } from "react";

const faqs = [
  {
    question: "¿Qué es Speed Dating?",
    answer:
      "Es una forma de conocer a varias personas en una sola noche mediante conversaciones individuales de pocos minutos. Cuando termina una conversación, pasas a conocer a otra persona.",
  },
  {
    question: "¿Qué es Encuentro?",
    answer:
      "Encuentro organiza experiencias de Speed Dating presencial en Medellín, en un ambiente agradable, relajado y respetuoso.",
  },
  {
    question: "¿Tengo que estar buscando una relación seria?",
    answer:
      "No. Basta con tener ganas de conocer nuevas personas y participar con respeto y honestidad. No necesitas tener expectativas sentimentales definidas.",
  },
  {
    question: "¿Puedo asistir solo o sola?",
    answer:
      "¡Claro! Puedes venir por tu cuenta. Nuestro anfitrión te explicará la dinámica y coordinará las conversaciones.",
  },
  {
    question: "¿Qué pasa si no sé de qué hablar?",
    answer:
      "No te preocupes. Tendremos preguntas sugeridas para romper el hielo y facilitar las conversaciones.",
  },
  {
    question: "¿Con cuántas personas voy a conversar?",
    answer:
      "Conocerás a varias personas durante el encuentro. El número de conversaciones dependerá del grupo y de la asistencia efectiva.",
  },
  {
    question: "¿Qué pasa si alguien me gusta?",
    answer:
      "Al finalizar, podrás indicarnos de forma privada a quién te gustaría volver a ver. Si esa persona también está interesada, los ponemos en contacto con su autorización.",
  },
  {
    question: "¿Qué pasa si no conecto con nadie?",
    answer:
      "No pasa nada. Encuentro también es una oportunidad para disfrutar de una noche diferente, conversar y conocer nuevas personas.",
  },
  {
    question: "¿Cómo confirmo mi reserva?",
    answer:
      "Completa el formulario de inscripción. Nuestro equipo te contactará para gestionar el pago y confirmar tu cupo.",
  },
  {
    question: "¿Compartirán mis datos de contacto?",
    answer:
      "Solo compartiremos tus datos de contacto con otro participante cuando exista interés mutuo y ambos lo autoricen.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-stone-900">{faq.question}</span>
                  <span className="ml-4 text-xl text-stone-400">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-stone-600">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
