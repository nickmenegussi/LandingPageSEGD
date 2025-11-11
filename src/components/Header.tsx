import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Menu, X, Globe } from 'lucide-react'; // Ícones úteis

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    const headerVariants = {
        hidden: { y: -100, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    // Animação de entrada dos links de navegação (Stagger)
    const navItemVariants = {
        hidden: { y: -20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };
    
    // Lista de links
    const navLinks = [
        { name: 'Início', href: '#home', current: true },
        { name: 'Sobre', href: '#about' },
        { name: 'Serviços', href: '#services' },
        { name: 'Obras', href: '#works' },
        { name: 'Contato', href: '#contact' },
    ];
    
    return (
        <motion.header
            className="sticky top-0 z-50 shadow-md bg-white dark:bg-gray-900"
            variants={headerVariants}
            initial="hidden"
            animate="visible"
        >
            <nav className="max-w-screen-xl mx-auto p-4 flex flex-wrap items-center justify-between">
                
                {/* 1. Logo */}
                <a href="#" className="flex items-center space-x-2">
                    <BookOpen className="w-8 h-8 text-blue-700" />
                    <span className="self-center text-2xl font-bold whitespace-nowrap text-gray-900 dark:text-white">
                        Delanne<span className="text-blue-700">.Net</span>
                    </span>
                </a>

                {/* 2. Botão de Menu Mobile */}
                <div className="flex items-center md:order-2 space-x-3 md:space-x-0">
                    
                    {/* Botão de Idioma (Simplificado e Limpo) */}
                    <button 
                        type="button" 
                        className="inline-flex items-center font-medium justify-center px-3 py-2 text-sm text-gray-700 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition duration-150"
                    >
                        <Globe className="w-4 h-4 me-2 text-blue-600" />
                        PT-BR
                    </button>

                    {/* Botão de Toggle do Menu Mobile */}
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        type="button" 
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" 
                        aria-controls="navbar-menu" 
                        aria-expanded={isMenuOpen}
                    >
                        <span className="sr-only">Abrir menu principal</span>
                        {isMenuOpen ? (
                            <X className="w-6 h-6" /> // Ícone de Fechar
                        ) : (
                            <Menu className="w-6 h-6" /> // Ícone de Menu
                        )}
                    </button>
                </div>

                {/* 3. Menu de Navegação (Desktop e Mobile) */}
                <div 
                    className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isMenuOpen ? 'block' : 'hidden'}`} 
                    id="navbar-menu"
                >
                    <motion.ul 
                        className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {navLinks.map((link) => (
                            <motion.li 
                                key={link.name}
                                variants={navItemVariants}
                                whileHover={{ scale: 1.05, color: '#3b82f6' }} // Animação ao passar o mouse
                            >
                                <a 
                                    href={link.href} 
                                    className={`block py-2 px-3 ${link.current ? 'text-white bg-blue-700 md:bg-transparent md:text-blue-700' : 'text-gray-900 hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700'} rounded-lg md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent transition-colors duration-200`} 
                                    aria-current={link.current ? 'page' : undefined}
                                    onClick={() => isMenuOpen && setIsMenuOpen(false)} // Fecha o menu no mobile ao clicar
                                >
                                    {link.name}
                                </a>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>
            </nav>
        </motion.header>
    )
}

// Variants para o menu de navegação (útil para o stagger)
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.5 // Atraso após a entrada do header
        }
    }
};