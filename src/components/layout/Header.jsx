'use client';

import './Header.css';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="header__container">
                <span className="header__logo">Zipaquirá FC</span>

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Abrir menú"
                    >
                    ☰
                </button>

                <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
                    <Link href="/">Home</Link>
                    <Link href="/partidos">Partidos</Link>
                    <Link href="/tabla">Tabla</Link>
                    <Link href="/staff">Staff</Link>
                    <Link href="/jugadores">Jugadores</Link>
                </nav>
            </div>
        </header>
    );
}
