import React from "react";
import ReactDOM from "react-dom/client";
import LoadingScreen from "./components/LoadingScreen";
import "./index.css";

// Fetch the portfolio while the original intro plays.
const portfolio = import("./App");
const App = React.lazy(() => portfolio);

function Portfolio() {
  const [ready, setReady] = React.useState(false);
  const finish = React.useCallback(() => {
    React.startTransition(() => setReady(true));
  }, []);

  return (
    <React.Suspense fallback={null}>
      {ready ? <App /> : <LoadingScreen onLoadingComplete={finish} />}
    </React.Suspense>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);
