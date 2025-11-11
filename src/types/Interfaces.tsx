import type { LucideProps } from "lucide-react"

export  interface Logo {
    src: string,
    alt: string,
    name: string
}

export interface ServiceItem{
    id: number,
    title: string,
    image: React.ComponentType<LucideProps> // para que eu possa usar como componente a imagem.
}

export interface TitlesItems{
    id: number,
    title: string
}