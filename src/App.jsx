import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import './assets/App.css';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Button from './components/common/Button';
import Input from './components/common/Input';
import Dashboard from './components/Dashboard';
import UserGateway from './components/UserGateway';
import CurrentYear from './components/CurrentYear';

function App() {
  useEffect(() => {
    // Initialize Lenis for buttery-smooth physical inertia scrolling
    const lenis = new Lenis({
      duration: 1.5, // slightly longer for super smooth emphasis
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.2
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  const [userState, setUserState] = useState('admin'); // can be 'admin', 'user', or 'suspended'

  // Construct a user object based on the interactive toggle state
  const mockUser = {
    name: "Alex",
    role: userState === 'admin' ? 'admin' : 'user',
    status: userState === 'suspended' ? 'suspended' : 'active'
  };

  return (
    <>
      <div className="glass-glow"></div>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <h1 className="title">First Day Assignment</h1>

          <section className="glass-panel">
            <h2><span style={{ fontSize: '1.5rem', marginRight: '5px' }}>📊</span> Dashboard</h2>
            <p className="subtitle">Component composition with Sidebar, Main Data Zone and Footer.</p>
            <Dashboard />
          </section>

          <section className="glass-panel">
            <h2><span style={{ fontSize: '1.5rem', marginRight: '5px' }}>🛡️</span> User Gateway</h2>
            <p className="subtitle">Declarative UI dynamically responding to Role and Status.</p>

            <div className="toggle-group">
              <button
                className={`btn-primary ${userState !== 'admin' ? 'btn-secondary' : ''}`}
                onClick={() => setUserState('admin')}>
                Test Admin User
              </button>
              <button
                className={`btn-primary ${userState !== 'user' ? 'btn-secondary' : ''}`}
                onClick={() => setUserState('user')}>
                Test Regular User
              </button>
              <button
                className={`btn-primary ${userState !== 'suspended' ? 'btn-secondary' : ''}`}
                onClick={() => setUserState('suspended')}>
                Test Suspended User
              </button>
            </div>

            <div className="gateway-container">
              <UserGateway user={mockUser} />
            </div>
          </section>

          <section className="glass-panel">
            <h2><span style={{ fontSize: '1.5rem', marginRight: '5px' }}>📅</span> Current Year JSX</h2>
            <div style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', display: 'inline-block' }}>
              <span style={{ fontSize: '1.2rem' }}><CurrentYear /></span>
            </div>
          </section>

          <section className="glass-panel">
            <h2><span style={{ fontSize: '1.5rem', marginRight: '5px' }}>🧩</span> Reusable Components (Bonus)</h2>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginTop: '20px' }}>
              <Input type="text" placeholder="Type here..." />
              <Button onClick={() => {
                const audio = new Audio('/faaahh.mp3');
                audio.play();
                alert('Faaaaahhhhhhhhhh!');
              }}>
                Click Me
              </Button>
            </div>
          </section>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App;
