import React from "react";
import ImageGabrielDelanne from "../assets/image/download 1.png";
import ImageLogoFergs from "../assets/image/download.png";
import feb from "../assets/image/feb.png";
import ume from "../assets/image/ume.png";
import anotherLogo from "../assets/image/image 150.png";
import { Bird, Hamburger, HelpCircle, Settings, Trash } from "lucide-react";
import type { Logo, ServiceItem, TitlesItems } from "../types/Interfaces";
import { motion } from 'framer-motion';
import { Cursor, useTypewriter } from "react-simple-typewriter";


export default function MainContent() {
  const TITLES = [
    "Gabriel Delanne",
    "Espiritismo Consolador",
    "Ciência e Fé",
    "A Obra de Delanne"
  ];

  const [heroText] = useTypewriter({
    words: TITLES, loop: 0,
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 2000,
  })

  const logos: Logo[] = [
    { src: ImageLogoFergs, alt: "Fergs", name: "Fergs" },
    { src: feb, alt: "FEB", name: "FEB" },
    { src: ume, alt: "UME", name: "UME" },
    { src: anotherLogo, alt: "Parceiro", name: "Parceiro" }
  ]

  const services: ServiceItem[] = [{
    id: 1, title: 'Teste 1', image: Bird
  }, { id: 2, title: 'Teste 2', image: Trash }, { id: 3, title: 'Teste 3', image: HelpCircle }, { id: 4, title: 'Teste 4', image: Trash }, { id: 5, title: 'Teste 5', image: Settings }
    , { id: 5, title: 'Teste 5', image: Hamburger }]

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Atraso entre os elementos filhos
      },
    },
  };
  return (
    <main className="">
      <section className="bg-linear-to-br from-blue-900 flex flex-col  items-center to-gray-900 min-h-[85vh] justify-center">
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


        <div className="relative max-w-7xl mx-auto px-4 py-16 flex flex-col inset-0 z-0 ">
          <motion.div className="text-center" >
            <img />
          </motion.div>
          <motion.div 
          className="text-center order-1"
          variants={staggerContainer}
            initial="hidden"
            animate="visible">
            <motion.p className="text-xl text-yellow-400 mb-3 tracking-wide uppercase font-semibold"
              variants={fadeIn}
              transition={{ duration: 0.8 }}>
              A Obra e o Legado de
            </motion.p>
            <motion.h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg leading-tight text-yellow-500" variants={fadeIn}
              transition={{ delay: 0.2, duration: 0.8 }}>
              {heroText}
              <Cursor cursorStyle='|' cursorColor="yellow" />
            </motion.h1>

            {/* <motion.hr className="w-24 h-1 bg-blue-500 mx-auto my-6 rounded-full" variants={fadeIn}
              transition={{ delay: 0.4, duration: 0.8 }} /> */}
            <motion.p className="text-gray-50 text-lg opacity-90 max-w-xl italic mx-auto mb-8 leading-relaxed">
              "Reviver, Nascer, Morrer tal é a lei"
            </motion.p>
            <motion.div className="text-gray-50 ">
              <a>Explore suas Obras</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className=" border-gray-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Título que conecta com as logos */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-0.5 bg-blue-600"></div>
              <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
                Apoiado por
              </span>
              <div className="w-12 h-0.5 bg-blue-600"></div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Instituições <span className="text-blue-600">Parceiras</span>
            </h2>
          </div>

          {/* Grid de Logos - Agora mais integrado */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 items-center">
            {logos.map((logo: Logo, index) => (
              <div
                key={index}
                className="flex flex-col items-center group cursor-pointer p-4 rounded-lg  transition-all duration-300"
              >
                <div className="p-4  transition-all duration-300">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-16 h-16 md:w-20 md:h-20 object-contain 
                      filter grayscale group-hover:grayscale-0  
                      transition-all duration-300 
                      group-hover:scale-110"
                  />
                </div>
                {/* Nome da instituição - opcional */}
                {/* <span className="mt-3 text-sm font-medium text-gray-600 transition-colors duration-300">
                  {logo.name}
                </span> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-h-screen l bg-white">
        <div className="mx-auto p-5">
          <div className="items-center">
            {/* <div className="w-1 h-20 bg-blue-600 mx-"></div> */}
            <div className="text-center mb-12">
              <span className="text-blue-600 font-semibold uppercase tracking-wide text-lg">
                Sobre Nós
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-4">
                Nossa história
              </h2>
              <div className="w-20 h-1 bg-blue-700 mx-auto"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-4 ">
            <div className="col-span-2  group cursor-pointer">
              <img
                src={ImageGabrielDelanne}
                alt="image-gabriel-dellane-apresentation"
                className="max-w-full min-w-auto h-auto rounded-xl object-cover  shadow-lg transform group-hover:scale-105 transition-all duration-500"
              />
            </div>
            <div className="col-span-1  group cursor-pointer">
              <img
                src={ImageGabrielDelanne}
                alt="image-gabriel-dellane-apresentation"
                className=" w-64 h-auto rounded-xl object-cover  shadow-lg transform group-hover:scale-105 transition-all duration-500"
              />
            </div>
            <div className="col-span-1  group cursor-pointer">
              <img
                src={ImageGabrielDelanne}
                alt="image-gabriel-dellane-apresentation"
                className=" w-64 h-auto rounded-xl object-cover  shadow-lg transform group-hover:scale-105 transition-all duration-500"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center mt-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Gabriel Delanne
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg border-l-4 border-blue-600 pl-4">
                  A Concept Softworks é uma empresa de software especializada no
                  desenvolvimento de soluções personalizadas para nossos
                  clientes.
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Desenvolvemos software sob medida para clientes - atendendo
                  desde instituições financeiras e empresas médicas até
                  companhias de tecnologia e organizações governamentais.
                </p>

                <p className="text-gray-600 leading-relaxed">
                  Nossa abordagem combina expertise técnica com entendimento
                  profundo das necessidades do negócio, entregando soluções que
                  realmente fazem a diferença.
                </p>
              </div>

              {/* 🎨 BOTÃO SIMPLES - Call to action básico */}
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg 
                hover:bg-blue-700 transition-colors duration-300 
                font-medium mt-4">
                Saiba mais sobre nós
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 ">
        <div className="mx-auto p-5">
          <h2 className="uppercase font-semibold text-blue-700 text-center mt-5 mb-10 text-2xl">Nossos Serviços</h2>
          <div className="grid grid-cols-2 items-center gap-10">
            {services.map((items: ServiceItem) => (
              <div key={items.id} className={`flex flex-col items-center p-10 gap-5 rounded-xl 
              ${items.id % 2 === 0 ? 'bg-blue-800' : 'bg-gray-50'}`}>
                <items.image size={24} color={`${items.id % 2 === 0 ? 'white' : 'black'}`} />
                <p className={`${items.id % 2 === 0 ? 'text-white' : 'text-blue-700'}`}>{items.title}</p>
              </div>
            ))}

          </div>
        </div>
      </section>
    </main>
  );
}
