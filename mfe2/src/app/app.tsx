import React from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import styles from './app.module.scss';

export function App() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Micro Frontend 2</h1>
        <p>This is another remote micro frontend application</p>
      </div>

      <div className={styles.navigation}>
        <ul>
          <li>
            <Link to="/" className={styles.navLink}>Home</Link>
          </li>
          <li>
            <Link to="/page-2" className={styles.navLink}>Page 2</Link>
          </li>
        </ul>
      </div>

      <div className={styles.content}>
        <Routes>
          <Route
            path="/"
            element={
              <div className={styles.page}>
                <h2>Welcome to MFE2</h2>
                <p>This is the home page of Micro Frontend 2.</p>
                <Link to="/page-2" className={styles.link}>Go to Page 2</Link>
              </div>
            }
          />
          <Route
            path="/page-2"
            element={
              <div className={styles.page}>
                <h2>Page 2</h2>
                <p>This is page 2 of Micro Frontend 2.</p>
                <Link to="/" className={styles.link}>Back to Home</Link>
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
