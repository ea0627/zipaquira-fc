'use client';

import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__brand">
                    <span className="footer__logo">Zipaquirá FC</span>
                    <span className="footer__year">
                        © {new Date().getFullYear()}
                    </span>
                </div>

                <div className="footer__social">
                    <a
                        href="https://www.instagram.com/zipaquirafc_col/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram Zipaquirá FC"
                    >
                        Instagram
                    </a>
                </div>
            </div>
        </footer>
    );
}
