import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Body from './components/MainBody/Body';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-layout">
        <Sidebar />
        <Body />
      </div>
      <Footer />
    </div>
  );
}

export default App;