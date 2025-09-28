import React from 'react';
import type { IArticleTrajectory } from '../../../Types/Types';
import styles from './Trajectory.module.css';

interface Props {
  data: IArticleTrajectory;
}

const ArticleTrajectory: React.FC<Props> = ({ data }) => {
  const { titulo, subtitulo, descricao } = data;

  const textoDescricao = descricao.split('. ');

  return (
    <article className={styles.articleTrajectory}>
      <header>
        <img src="" alt="" />
        <h3>{titulo}</h3>
        <h4>{subtitulo}</h4>
      </header>
      <div>
        <div></div>
        <div>
          {textoDescricao.map((paragrafo, i) => (
            <p key={'paragrafo' + i}>{paragrafo}</p>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ArticleTrajectory;
