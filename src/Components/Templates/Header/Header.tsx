import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div>
        <Link to="#">
          <img src="/src/assets/logo.png" alt="Logo" />
        </Link>
      </div>
      <nav className={styles.nav}>
        <button className={styles.button}></button>
        <ul className={styles.ul}>
          <li>
            <Link to="#tragetoria" className={styles.link}>
              Minha Tragetória
            </Link>
          </li>
          <li>
            <Link to="#historia" className={styles.link}>
              Minha História
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
