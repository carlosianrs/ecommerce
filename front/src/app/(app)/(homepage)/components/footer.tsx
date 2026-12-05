import Link from "next/link";
import { Phone, AtSign, Instagram } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const links = [
  { label: "Sobre nós", href: "/sobre" },
  { label: "Política de Privacidade", href: "/privacidade" },
  { label: "Localização", href: "/localizacao" },
  { label: "Minha Conta", href: "/minha-conta" },
];

const contacts = [
  {
    icon: Phone,
    label: "(85) 98888-8888",
    href: "https://wa.me/5585988888888",
  },
  {
    icon: AtSign,
    label: "web@gmail.com",
    href: "mailto:web@gmail.com",
  },
  {
    icon: Instagram,
    label: "@wepsuplementos",
    href: "https://instagram.com/wepsuplementos",
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-linear-to-r from-store via-store-secondary to-black text-white mt-10">
      <div className="mx-auto max-w-360 px-6 pt-10 pb-4 md:px-12">
        <div className="grid grid-cols-1 gap-8 pb-14 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <h2 className="mb-3 text-xl font-bold">
              L2 Store
            </h2>
            <p className="max-w-60 text-sm leading-relaxed">
              Adquira conosco os melhores produtos.
            </p>
          </div>

          <div className="md:mx-auto">
            <h3 className="mb-3 text-sm font-semibold">
              Saiba mais
            </h3>

            <nav className="flex flex-col items-start gap-1">
              {links.map(({ label, href }) => (
                <Button
                  key={href}
                  variant="link"
                  asChild
                  className="h-auto p-0 font-normal text-white"
                >
                  <Link href={href}>{label}</Link>
                </Button>
              ))}
            </nav>
          </div>

          <div className="md:mx-auto">
            <h3 className="mb-3 text-sm font-semibold">
              Central de Atendimento
            </h3>

            <div className="flex flex-col items-start gap-1 text-sm">
            {contacts.map(({ icon: Icon, label, href }) =>
              href ? (
                <Button
                  key={label}
                  variant="link"
                  asChild
                  className="h-auto gap-2 p-0 font-normal text-white"
                >
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </a>
                </Button>
              ) : (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0" />
                  <span>{label}</span>
                </div>
              )
            )}
            </div>
          </div>
        </div>

        <Separator className="bg-white/60" />

        <p className="pt-4 text-center text-xs">
          © {new Date().getFullYear()}, Carlos Ian Rodrigues dos Santos
        </p>

      </div>
    </footer>
  );
}