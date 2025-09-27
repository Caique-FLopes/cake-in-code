import React from 'react';
import styles from './Apresentation.module.css';
import { Link } from 'react-router-dom';

const Apresentation = () => {
  return (
    <section className={styles.container}>
      <div className="internal-container">
        <h2 className={styles.titleBanner}>
          Usando a tecnologia para transformar a experiência do seu
          <span> Usuário</span>
        </h2>
        <Link to="#" className={styles.button}>
          Tenho uma nova ideia
        </Link>
      </div>
      <div className="internal-container">
        <img
          src="/src/assets/profile.png"
          alt="imagem de Caique Fernandes"
          className={styles.imgProfile}
        />
      </div>
    </section>
  );
};

export default Apresentation;
