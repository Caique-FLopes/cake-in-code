import React from 'react';
import type { IArticleTrajectory } from '../../../Types/Types';

const Trajectory = () => {
  const [trajectory, setTrajectory] = React.useState<string>('empresas');
  const [error, setError] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [dataTrajectory, setDataTrajectory] =
    React.useState<IArticleTrajectory>();

  React.useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch('/src/data.json');

        if (!res.ok) return;
        const json = await res.json();
        setDataTrajectory(json['empresas']);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [trajectory]);
  return (
    <section>
      <div>
        <button></button>
        <button></button>
        <button></button>
      </div>
      <div></div>
    </section>
  );
};

export default Trajectory;
