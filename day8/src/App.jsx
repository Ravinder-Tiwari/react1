import { useState } from "react";

const App = () => {
  const [dark, setDark] = useState(false);

  return (
    <div style={{
      backgroundColor: dark ? "#000" : "#fff",
      color: dark ? "#fff" : "#000",
      height: "100vh"
    }}>
      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>
    </div>
  );
};


export default App;
