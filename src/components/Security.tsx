const items = [
  {
    title: "Lugares públicos",
    description:
      "Nuestros encuentros se realizan en establecimientos abiertos al público, con un anfitrión presente durante la experiencia.",
  },
  {
    title: "Respeto y libertad",
    description:
      "Participa a tu ritmo. No tienes ninguna obligación de compartir tus datos de contacto ni de volver a encontrarte con otra persona.",
  },
  {
    title: "Privacidad",
    description:
      "Solo compartimos tus datos de contacto con otro participante cuando existe interés mutuo y ambos lo autorizan.",
  },
];

export function Security() {
  return (
    <section id="seguridad" className="scroll-mt-20 bg-stone-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Espacio Seguro
          </h2>
          <p className="mt-4 text-stone-600">Disfruta del encuentro con tranquilidad.</p>
        </div>

        <div className="mt-14 space-y-8">
          {items.map((item) => (
            <div key={item.title} className="border-t border-stone-200 pt-6">
              <h3 className="font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-1 text-sm text-stone-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
