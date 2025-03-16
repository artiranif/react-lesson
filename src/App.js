import './App.css';
import Language from './Languages/Language';


// This is a component, it's a javascript function but return a html
// we use it as a single tag: <App />
function App() {
  return (
    <div className="App">
      Hello world
      <table>
        <thead>
            <tr>
            <th scope="col">Language</th>
            <th scope="col">Niveau</th>
            </tr>
        </thead>
        <tbody>
        <Language nom='Python' niveau='facile'/>
        </tbody>
    
    </table>
    </div>
  );
}

export default App;
