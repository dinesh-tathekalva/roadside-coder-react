import './App.css';
import { useState } from 'react';
import explorer from './Data/folderData'
import Folder from './components/Folder';
import './styles.css';

function App() {
const [explorerData, setExplorerData] =  useState(explorer)


  return (
    <div className="App">
     <Folder explorer = {explorerData}/>
    </div>
  );
}

export default App;
