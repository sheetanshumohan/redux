import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import UserPage from './UserPage';
import RepoPage from './RepoPage';
import DevTools from './DevTools';
import { store } from '../app/store';

const Root: React.FC = () => (
  <Provider store={store}>
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/:login/:name" element={<RepoPage />} />
          <Route path="/:login" element={<UserPage />} />
        </Routes>
        <DevTools />
      </div>
    </Router>
  </Provider>
);

export default Root;