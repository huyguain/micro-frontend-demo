import React, { Suspense, lazy } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import styles from './app.module.scss';

// Lazy load micro frontends
const Mfe1App = lazy(() => import('mfe1/App'));
const Mfe2App = lazy(() => import('mfe2/App'));

export function App() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Micro Frontend Shell</h1>
        <p>Main application that integrates multiple micro frontends</p>
      </div>

      <nav className={styles.navigation}>
        <ul>
          <li>
            <Link to="/" className={styles.navLink}>Home</Link>
          </li>
          <li>
            <Link to="/mfe1" className={styles.navLink}>Micro Frontend 1</Link>
          </li>
          <li>
            <Link to="/mfe2" className={styles.navLink}>Micro Frontend 2</Link>
          </li>
        </ul>
      </nav>

      <main className={styles.content}>
        <Suspense fallback={<div className={styles.loading}>Loading...</div>}>
          <Routes>
            <Route
              path="/"
              element={
                <div className={styles.homePage}>
                  <h2>Welcome to the Micro Frontend Shell</h2>
                  <p>This is the main application that integrates multiple micro frontends using Module Federation.</p>
                  <div className={styles.features}>
                    <div className={styles.feature}>
                      <h3>Micro Frontend 1</h3>
                      <p>A React application with beautiful UI</p>
                      <Link to="/mfe1" className={styles.link}>View MFE1</Link>
                    </div>
                    <div className={styles.feature}>
                      <h3>Micro Frontend 2</h3>
                      <p>Another React application with different styling</p>
                      <Link to="/mfe2" className={styles.link}>View MFE2</Link>
                    </div>
                  </div>
                </div>
              }
            />
            <Route
              path="/mfe1/*"
              element={<Mfe1App />}
            />
            <Route
              path="/mfe2/*"
              element={<Mfe2App />}
            />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
