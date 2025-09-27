import { BrowserRouter } from 'react-router-dom';
import './App.css';
import Header from './Components/Templates/Header/Header';
import Apresentation from './Components/Templates/Apresentation/Apresentation';
import Trajectory from './Components/Templates/Trajectory/Trajectory';

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main>
          <Apresentation />
          <Trajectory />
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;
