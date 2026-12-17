import { linkWhatsApp } from '../config/site'
import { BrandIcon } from './ui/SocialIcons'
import { whatsappPath } from '../config/redes'

const MENSAGEM =
  'Olá! Paz e bem! Gostaria de entrar em contato com a Paróquia Santa Luzia do Bom Futuro para tirar uma dúvida. Poderiam me ajudar, por favor?'

/** Atalho flutuante para a secretaria via WhatsApp (somente no site público). */
export default function WhatsAppButton() {
  return (
    <a
      href={linkWhatsApp(MENSAGEM)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a paróquia pelo WhatsApp (abre em nova aba)"
      className="group fixed bottom-5 right-5 z-[90] flex h-14 items-center rounded-full bg-[#1fa855] pl-4 pr-4 text-white shadow-[0_14px_30px_-10px_rgba(18,94,48,0.65)] ring-4 ring-white/70 transition-all duration-500 ease-[var(--ease-out-expo)] hover:bg-[#178f47] md:bottom-8 md:right-8"
    >
      <BrandIcon path={whatsappPath} size={24} />
      <span className="grid max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:ml-2.5 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:max-w-40 group-focus-visible:opacity-100">
        Fale conosco
      </span>
    </a>
  )
}
