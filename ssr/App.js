import { createElement, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return createElement(
    "div",
    null,
    createElement("h1", null, "Hello world"),
    createElement("p", null, "This is SSR demo"),
    createElement(
      "button",
      { onClick: () => setCount((prev) => prev + 1) },
      `Count: ${count}`
    )
  );
}

export default App;
