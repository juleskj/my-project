import logo from "./logo.svg";
import "./App.css";
import MyComponent from "./components/MyComponent";
import MyClassComponent from "./components/MyClassComponent";

import ToogleSwitch from "./components/ToogleSwitch";
import Swr from "./json/Swr";
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>

        <MyComponent></MyComponent>
        <Swr></Swr>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
