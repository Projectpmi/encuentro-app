import Image from "next/image";
import { IconInstagram, IconMail, IconWhatsApp } from "@/components/icons";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/encuentroapp/",
    icon: IconInstagram,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/573024565727",
    icon: IconWhatsApp,
  },
  {
    label: "Correo electrónico",
    href: "mailto:contact.encuentroapp@gmail.com",
    icon: IconMail,
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-stone-900 py-12 text-stone-300">
      <Image
        src="/images/footer-candlelit.png"
        alt="Pareja compartiendo una velada cálida e iluminada con velas en un encuentro de Encuentro"
        fill
        className="object-cover opacity-30"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <span className="text-lg font-bold tracking-tight text-white">ENCUENTRO</span>
        <p className="max-w-md text-sm font-semibold text-stone-200">
          Menos pantallas. Más química.
        </p>
        <p className="max-w-md text-sm text-stone-400">
          Nuevas personas. Buenas conversaciones. Sin presión.
        </p>
        <p className="text-sm text-stone-400">Medellín, Colombia.</p>

        <div className="mt-6 w-full max-w-md border-t border-stone-700 pt-6">
          <p className="font-semibold text-stone-100">
            ¿Todavía no estás listo para participar?
          </p>
          <p className="mt-1 text-sm text-stone-400">
            Síguenos y descubre una manera diferente de conocer personas.
          </p>
          <div className="mt-4 flex items-center justify-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-stone-300 transition hover:text-rose-500"
              >
                <social.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-stone-500">
          © {new Date().getFullYear()} Encuentro. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
