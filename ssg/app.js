import { createElement } from "react";

function App() {
  return createElement(
    "div",
    null,
    createElement("h1", null, "Hello world"),
    createElement("p", null, "This is SSG demo")
  );
}

export default App;
