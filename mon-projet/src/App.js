import './styles.css';
import Maingoal from './Maingoal';
function App() {
  return (
    <div>
      <Maingoal />
      <div id='App'><h1>Time to Practice!</h1>
        <p>Build a <span>&lsaquo;MainGoal&rsaquo; </span> component and insert it below this text.</p><br />
        <p>Your <span>&lsaquo;MainGoal&rsaquo;</span> component should simply output some text that describes your main course goal (e.g.. "My main goal: Learn React in great detail").</p>
        <p>Important: You custom component must contain the text "My main goat" .</p>
        <p>Also important: For the automatic checks to succeed, you must <span>export your custom component function! Not as a default but simply by adding the export keyword in front of your function (e.g.. export function YOUR_COMPONENT_NAME )</span></p>
      </div>

    </div>
  );
}

export default App;
