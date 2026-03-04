import React from 'react';
import FetchThen from './components/FetchThen';
import FetchAsync from './components/FetchAsync';
import AxiosAsync from './components/AxiosAsync';
import './index.css';

function App() {
  return (
    <div className="container">
      <h1>Working with API in ReactJS</h1>
      <div className="dashboard">
        <FetchThen />
        <FetchAsync />
        <AxiosAsync />
      </div>
    </div>
  );
}

export default App;
