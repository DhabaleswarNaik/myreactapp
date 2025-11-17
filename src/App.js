import './App.css';
import Parent1 from './CallbackParent.js';
//import IssueList from './IssueList.js';
import Event1 from './Event1.js';
import StateComp from './States.js';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* <IssueList/> */}
       {/* <Event1/>
        <StateComp/>*/}
        <Parent1/>
      </header>
    </div>
  );
}
export default App;
