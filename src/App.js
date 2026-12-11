import './App.scss';

import AppRoutes from './routes/AppRoutes';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

function App() {
  return (
    <>
      <ReactLenis root options={{ duration: 1.0 }}>
        <AppRoutes />
      </ReactLenis></>
  );
}

export default App;
