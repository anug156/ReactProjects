import { createRoot } from "react-dom/client";
import reactLogo from "./assets/react.svg";
import "./index.css";

function JsxRules() {
  return (
    <>
      <h1 id="head">Mini Project 1</h1>
      <div className="card">
        <nav>
          <img className="logo" src={reactLogo} />
          <h1 className="heading">Rules of JSX</h1>
        </nav>
        <div className="content">
          <ul className="listItems">
            <li>Must have enclose JSX in a Root Element</li>

            <li>Close the Tags Properly</li>
            <li>
              Use className for CSS class, as class is reserved word in JS
            </li>
            <li>Use camelCase for attributes</li>
            <li>use flower braces for JS</li>
          </ul>
        </div>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<JsxRules />);
