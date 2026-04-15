import './style.css';

import { of, map, Observable, Subscription, BehaviorSubject } from 'rxjs';
import { renderSpec } from 'jsx-view';

of('World')
  .pipe(map((name) => `Hello, ${name}!`))
  .subscribe(console.log);

const rootSub = new Subscription();

document.body.appendChild(renderSpec(rootSub, <App />));

function App(props: {}) {
  const b = new BehaviorSubject('cornflowerblue');
  return (
    <div>
      <h3>Hello in ${b}</h3>
    </div>
  );
}
// Open the console in the bottom right to see results.
