# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```


Códigos que utilizarei ainda para o mainContent:

import React from "react";
import ImageGabrielDelanne from "../assets/image/download 1.png";
import ImageLogoFergs from "../assets/image/download.png";
import feb from "../assets/image/feb.png";
import ume from "../assets/image/ume.png";
import anotherLogo from "../assets/image/image 150.png";
import { Bird, Hamburger, HelpCircle, Settings, Trash, BookOpen, Clock, Heart } from "lucide-react";
import type { Logo, ServiceItem } from "../types/Interfaces";
import { motion } from "framer-motion";
import { useTypewriter, Cursor } from 'react-simple-typewriter';

// ----------------------------------------------------------------------
// CUSTOM HOOK PARA RASTREAR O MOUSE (Removido para esta seção, mas mantido caso queira reintroduzir em outro lugar)
// ----------------------------------------------------------------------
/*
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};
*/

// ----------------------------------------------------------------------
// VARIANTS DE ANIMAÇÃO GERAL
// ----------------------------------------------------------------------

// Animação de entrada comum (Fade-in e Slide-up)
const itemFadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Contêiner para escalonar a entrada dos filhos
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1, // Atraso de 0.1s entre cada filho (logo, serviço)
        },
    },
};

// ----------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ----------------------------------------------------------------------
export default function MainContent() {
  // const { x, y } = useMousePosition(); // Removido da Seção 1

  // --- LÓGICA DO TYPEWRITER 1 (Hero Banner) ---
  const TITLES = [
    "Gabriel Delanne", 
    "Espiritismo Consolador", 
    "Ciência e Fé",
    "A Obra de Delanne"
  ];
  
  const [heroText] = useTypewriter({
    words: TITLES,
    loop: 0,
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });
  
  // --- LÓGICA DO TYPEWRITER 2 (Subtítulo Sobre Nós) ---
  const SUBTITLES = [
    "Compromisso com o Conhecimento.", 
    "Tradição e Inovação.", 
    "Pioneirismo Espírita."
  ];

  const [aboutSubtitle] = useTypewriter({
      words: SUBTITLES,
      loop: 0,
      typeSpeed: 80,
      deleteSpeed: 40,
      delaySpeed: 3000,
  });


  const logos: Logo[] = [
    { src: ImageLogoFergs, alt: "Logo da Federação Espírita do Rio Grande do Sul (FERGS)", name: "Fergs" },
    { src: feb, alt: "Logo da Federação Espírita Brasileira (FEB)", name: "FEB" },
    { src: ume, alt: "Logo da União das Sociedades Espíritas (UME)", name: "UME" },
    { src: anotherLogo, alt: "Outro Parceiro Institucional", name: "Parceiro" }
  ]

  const services: ServiceItem[] = [
    { id: 1, title: 'Estudo Aprofundado', image: BookOpen },
    { id: 2, title: 'Palestras e Workshops', image: Clock }, 
    { id: 3, title: 'Apoio Fraterno', image: Heart }, 
    { id: 4, title: 'Acervo Digital', image: HelpCircle }, 
    { id: 5, title: 'Publicações', image: Settings },
    { id: 6, title: 'Eventos', image: Hamburger }
  ]

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  
  return (
    <main className="">
      
      {/* ----------------------------------------------------- */}
      {/* SEÇÃO 1: HERO BANNER (NOVO LAYOUT LADO A LADO)      */}
      {/* ----------------------------------------------------- */}
      <section className="relative bg-gradient-to-br from-blue-900 to-gray-900 min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Camada de fundo para a imagem - para garantir que ela não afete o texto diretamente */}
        <div className="absolute inset-0 z-0 opacity-20">
            <motion.img
                src={ImageGabrielDelanne}
                alt="Retrato histórico de Gabriel Delanne, em tons escuros"
                className="w-full h-full object-cover object-center"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 3, ease: "easeOut" }}
            />
        </div>

        {/* Overlay para dar contraste e manter o texto legível */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* Conteúdo Principal do Hero - Grid responsivo */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between text-white gap-10">
            
            {/* Imagem de Gabriel Delanne (Coluna Esquerda para Desktop) */}
            <motion.div 
                className="md:w-1/2 flex justify-center order-2 md:order-1 mt-8 md:mt-0"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                <img
                    src={ImageGabrielDelanne}
                    alt="Retrato detalhado de Gabriel Delanne"
                    className="w-full max-w-sm md:max-w-md rounded-xl shadow-2xl border-4 border-yellow-400 object-cover transform hover:scale-[1.02] transition-transform duration-300"
                    style={{ aspectRatio: '3/4' }} // Garante proporção da imagem
                />
            </motion.div>

            {/* Texto Principal (Coluna Direita para Desktop) */}
            <motion.div
                className="text-center md:text-left md:w-1/2 order-1 md:order-2"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                {/* Subtítulo Fixo */}
                <motion.p
                    className="text-xl md:text-2xl font-semibold text-yellow-400 mb-3 tracking-wide uppercase"
                    variants={fadeIn}
                    transition={{ duration: 0.8 }}
                >
                    A Obra e o Legado de
                </motion.p>

                {/* Título Principal (Typewriter) */}
                <motion.h1
                    className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-4 drop-shadow-lg leading-tight"
                    variants={fadeIn}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    {heroText}
                    <Cursor cursorStyle='|' cursorColor='yellow' />
                </motion.h1>

                {/* Divisor Visual */}
                <motion.hr
                    className="w-24 h-1 bg-blue-500 md:mx-0 mx-auto my-6 rounded-full"
                    variants={fadeIn}
                    transition={{ delay: 0.4, duration: 0.8 }}
                />

                {/* Citação Adicional */}
                <motion.p
                    className="text-lg md:text-xl italic opacity-90 max-w-xl md:max-w-none mx-auto mb-8 leading-relaxed"
                    variants={fadeIn}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    "A ciência nos liberta da ignorância, a filosofia nos guia, e o Espiritismo nos revela a verdade da vida."
                </motion.p>

                {/* Botão de Chamada para Ação */}
                <motion.div
                    className="mt-8"
                    variants={fadeIn}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    <a
                        href="#conhecer-obra"
                        className="inline-flex items-center justify-center px-10 py-4 border-2 border-yellow-400 text-lg font-bold rounded-full shadow-2xl text-black bg-yellow-400 hover:bg-yellow-500 transition duration-300 transform hover:scale-[1.05] active:scale-95 group"
                    >
                        Explore Suas Obras
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                </motion.div>
            </motion.div>
        </div>
      </section>

      {/* ----------------------------------------------------- */}
      {/* SEÇÃO 2: PARCEIROS (Com Staggered Fade-in)           */}
      {/* ----------------------------------------------------- */}
      <motion.section 
        className="border-b border-gray-200 bg-white py-16"
        variants={containerVariants} // Usamos o container para a seção
        initial="hidden"
        whileInView="visible" // Anima ao entrar na viewport
        viewport={{ once: true, amount: 0.4 }} // Garante que anima uma vez quando 40% visível
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div 
              className="flex items-center justify-center gap-4 mb-4"
              variants={itemFadeIn} // Anima o cabeçalho
            >
              <div className="w-12 h-0.5 bg-blue-600"></div>
              <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
                Apoiado por
              </span>
              <div className="w-12 h-0.5 bg-blue-600"></div>
            </motion.div>
            <motion.h2 
              className="text-3xl font-bold text-gray-900"
              variants={itemFadeIn} // Anima o título
            >
              Instituições <span className="text-blue-600">Parceiras</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
            {logos.map((logo: Logo, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center group cursor-pointer p-4 rounded-lg hover:bg-blue-50 transition-all duration-300"
                variants={itemFadeIn} // Anima cada logo individualmente
              >
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 group-hover:shadow-md group-hover:border-blue-200 transition-all duration-300">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-16 h-16 md:w-20 md:h-20 object-contain 
                      filter grayscale group-hover:grayscale-0  
                      transition-all duration-300 
                      group-hover:scale-110"
                  />
                </div>
                <span className="mt-3 text-sm font-medium text-gray-600 transition-colors duration-300">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ----------------------------------------------------- */}
      {/* SEÇÃO 3: SOBRE NÓS (Com Typewriter 2)                  */}
      {/* ----------------------------------------------------- */}
      <motion.section 
        className="min-h-[80vh] bg-white py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-6xl mx-auto p-5">
          {/* HEADERS */}
          <div className="text-center mb-16">
            <motion.span 
              className="text-blue-600 font-semibold uppercase tracking-wide text-sm md:text-lg"
              variants={itemFadeIn}
            >
              A Essência da Nossa Missão
            </motion.span>
            <motion.h2 
              className="text-4xl font-extrabold text-gray-900 mt-3 mb-4"
              variants={itemFadeIn}
            >
              Nossa história: 
              <span className="text-blue-700 ml-2 block sm:inline">
                {aboutSubtitle}
                <Cursor cursorStyle='_' cursorColor='blue' />
              </span>
            </motion.h2>
            <motion.div 
              className="w-20 h-1 bg-blue-700 mx-auto"
              variants={itemFadeIn}
            ></motion.div>
          </div>

          {/* NOVO LAYOUT DE DUAS COLUNAS (TEXTO/IMAGEM) */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* COLUNA ESQUERDA: TEXTO E MISSÃO */}
            <motion.div 
              className="flex flex-col justify-center"
              variants={itemFadeIn}
            >
              <div className="space-y-8">
                
                <motion.div variants={itemFadeIn}>
                  {/* Título e Subtítulo */}
                  <h3 className="text-4xl font-bold text-gray-900 mb-4 leading-snug">
                    Gabriel Delanne: <span className="text-blue-600">O Cientista e o Doutrinador</span>
                  </h3>
                  
                  {/* Citação ou Missão */}
                  <p className="text-xl font-medium text-gray-700 leading-relaxed border-l-4 border-yellow-500 pl-4 py-2 italic bg-blue-50/50 rounded-r-lg">
                    "O nosso objetivo é preservar e divulgar o legado de **Gabriel Delanne**, unindo a razão científica à profundidade moral do Espiritismo."
                  </p>
                </motion.div>

                <div className="space-y-6 text-lg">
                  <motion.p className="text-gray-700 leading-relaxed" variants={itemFadeIn}>
                    **Gabriel Delanne (1857-1926)** foi um engenheiro, pesquisador e um dos principais sucessores de Allan Kardec. Sua obra é fundamental por aplicar o **método científico rigoroso** ao estudo dos fenômenos espíritas, oferecendo bases sólidas para a compreensão da imortalidade da alma e da lei de causa e efeito.
                  </motion.p>

                  <motion.p className="text-gray-700 leading-relaxed" variants={itemFadeIn}>
                    Através de seus livros, como *O Fenômeno Espírita* e *A Reencarnação*, ele demonstrou a importância da **experimentação** e da **observação** na Doutrina, consolidando-a não apenas como uma filosofia, mas como uma ciência de observação e uma moral de consequências.
                  </motion.p>
                </div>

                {/* Botão de Chamada para Ação */}
                <motion.button 
                  className="bg-blue-600 text-white px-8 py-3 rounded-full 
                    hover:bg-blue-700 transition-colors duration-300 
                    font-bold text-lg mt-6 shadow-xl"
                  variants={itemFadeIn}
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(59, 130, 246, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Conheça a Biografia Completa
                </motion.button>
              </div>
            </motion.div>
            
            {/* COLUNA DIREITA: IMAGEM EM DESTAQUE */}
            <motion.div 
              className="col-span-2 md:col-span-1 group cursor-pointer relative pt-4 md:pt-0"
              variants={itemFadeIn}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {/* Moldura de fundo sutil */}
              <div className="absolute inset-4 border-4 border-blue-200 rounded-xl hidden md:block"></div>
              
              <img
                src={ImageGabrielDelanne}
                alt="Retrato histórico de Gabriel Delanne em sépia"
                className="w-full h-auto max-h-[600px] object-cover rounded-xl shadow-2xl transform group-hover:scale-[1.01] transition-all duration-500 relative z-10"
              />
              
              {/* Legenda */}
              <p className="mt-4 text-center text-sm italic text-gray-500">
                Gabriel Delanne (1857-1926) - Um dos maiores expoentes do Espiritismo científico.
              </p>
            </motion.div>
            
          </div>
        </div>
      </motion.section>

      {/* ----------------------------------------------------- */}
      {/* SEÇÃO 4: SERVIÇOS (Com Staggered Fade-in)             */}
      {/* ----------------------------------------------------- */}
      <motion.section 
        className="min-h-screen bg-gray-100 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="mx-auto p-5 max-w-6xl">
          <motion.h2 
            className="uppercase font-extrabold text-blue-700 text-center text-4xl mt-5 mb-12"
            variants={itemFadeIn}
          >
            O que <span className="text-gray-900">Oferecemos</span>
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((items: ServiceItem) => (
              <motion.div 
                key={items.id} 
                className={`flex flex-col items-center p-10 gap-5 rounded-xl transition-all duration-500 
                ${items.id % 2 === 0 
                  ? 'bg-blue-800 shadow-xl text-white hover:bg-blue-700 hover:shadow-2xl' 
                  : 'bg-white shadow-lg text-blue-700 hover:shadow-xl hover:bg-blue-50'
                }`}
                variants={itemFadeIn} 
                whileHover={{ scale: 1.05 }} 
              >
                <div className={`p-4 rounded-full ${items.id % 2 === 0 ? 'bg-white/10' : 'bg-blue-100'}`}>
                    <items.image size={36} color={`${items.id % 2 === 0 ? 'white' : 'blue'}`} />
                </div>
                
                <p className={`text-2xl font-semibold text-center ${items.id % 2 === 0 ? 'text-white' : 'text-blue-800'}`}>{items.title}</p>
                
                <p className={`text-sm text-center ${items.id % 2 === 0 ? 'text-blue-200' : 'text-gray-600'}`}>
                    {/* Exemplo de descrição para dar contexto */}
                    {items.title === 'Estudo Aprofundado' && 'Cursos e grupos de estudo baseados nas obras originais.'}
                    {items.title === 'Palestras e Workshops' && 'Eventos online e presenciais com temas atuais e históricos.'}
                    {items.title === 'Apoio Fraterno' && 'Atendimento e acolhimento para todos que buscam conforto e orientação.'}
                    {items.title === 'Acervo Digital' && 'Acesso gratuito a textos, livros e documentos históricos raros.'}
                    {items.title === 'Publicações' && 'Lançamento de novas edições e traduções da obra de Delanne.'}
                    {items.title === 'Eventos' && 'Congressos e encontros anuais para a comunidade espírita.'}
                </p>
                
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}