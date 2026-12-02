import Image from "next/image"

const logoSrc = encodeURI("/images/Logótipo Para Vida Toda com Faixas Douradas.png")

type BrandLogoProps = {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Image
      src={logoSrc}
      alt="PARA VIDA TODA - Soluções em Tratamento de Água"
      width={2172}
      height={724}
      priority={priority}
      className={className}
    />
  )
}
