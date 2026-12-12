import './App.scss';

import AppRoutes from './routes/AppRoutes';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

function App() {
  return (
    <>
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          duration: 1.2,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        }}
      >
        <AppRoutes />
      </ReactLenis></>
  );
}

export default App;
