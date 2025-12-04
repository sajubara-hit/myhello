import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          우주적 운세뽑기
        </p>
        <a
          className="App-link"
          href="https://litt.ly/sajubara"
          target="_blank"
          rel="noopener noreferrer"
        >
          리틀리 사이트
        </a>
      </header>
    </div>
  );
}

export default App;
