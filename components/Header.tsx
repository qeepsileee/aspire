'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          Aspire Consult Kazakhstan
        </div>

        <nav className="nav">
          <Link href="/">Главная</Link>
          <Link href="/services">Услуги</Link>
          <Link href="/about">О компании</Link>
          <Link href="/contacts">Контакты</Link>
        </nav>

        <Link href="#consultation" className="cta">
          Консультация
        </Link>
      </div>
    </header>
  );
}
