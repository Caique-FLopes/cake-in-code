import React from 'react';
import type { IArticleTrajectory } from '../../../Types/Types';
import ArticleTrajectory from './ArticleTrajectory';
import styles from './Trajectory.module.css';

const Trajectory = () => {
  const [typeTrajectory, setTypeTrajectory] =
    React.useState<string>('empresas');
  const [trajectory, setTrajectory] = React.useState<IArticleTrajectory[]>([]);

  React.useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/src/data.json');

        if (!res.ok) return;

        const { tragetoria } = await res.json();
        setTrajectory(tragetoria[typeTrajectory]);
      } catch (err) {
        console.error(err);
      } finally {
        console.log('Carregou');
      }
    }
    fetchData();
  }, [typeTrajectory]);
  return (
    <section>
      <div className="container-buttons">
        <button
          className="buttonTrajectory"
          onClick={() => setTypeTrajectory('empresas')}
        >
          <img src="/src/assets/icon-empresas.png" alt="empresas" />
          Para Empresas
        </button>
        <button
          className="buttonTrajectory"
          onClick={() => setTypeTrajectory('clientes')}
        >
          <img src="/src/assets/icon-clientes.png" alt="clientes" />
          Para clientes
        </button>
        <button
          className="buttonTrajectory"
          onClick={() => setTypeTrajectory('academia')}
        >
          <img src="/src/assets/icon-academia.png" alt="academia" />
          Para academia
        </button>
      </div>
      <div className={styles.mapTrajectory}>
        {trajectory?.map((trajectory, i) => (
          <ArticleTrajectory data={trajectory} key={'trajectory' + i} />
        ))}
      </div>
    </section>
  );
};

export default Trajectory;
