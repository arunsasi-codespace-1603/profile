import './App.scss';
import { useState } from 'react';
import AppRoutes from './routes/AppRoutes';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import Preloader from './components/effects/PreLoader/PreLoader';
function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <ReactLenis root options={{ duration: 1.0 }}>
        <AppRoutes />
      </ReactLenis></>
  );
}

export default App;
