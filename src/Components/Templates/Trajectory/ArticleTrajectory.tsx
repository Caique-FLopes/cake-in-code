import React from 'react';
import type { IArticleTrajectory } from '../../../Types/Types';

interface Props {
  data: IArticleTrajectory;
}

const ArticleTrajectory: React.FC<Props> = () => {
  return (
    <article>
      <header>
        <img src="" alt="" />
        <h3></h3>
        <h4></h4>
      </header>
      <div>
        <div></div>
        <div>
          <p></p>
        </div>
      </div>
    </article>
  );
};

export default ArticleTrajectory;
