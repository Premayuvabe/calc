import { useState } from "react";
import Header from "./components/Header";
import MarksForm from "./components/MarksForm";
import ResultCard from "./components/ResultCard";
import type { Marks } from "./types/Marks";
import "./App.css"

function App() {
  const [marks, setMarks] = useState<Marks>({
    dataScience: "",
    artificialIntelligence: "",
    databaseManagement: "",
    computerArchitecture: "",
    computerNetworks: "",
  });

  const [showResult, setShowResult] = useState(false);

  return (
    <div>
      <Header />

      <MarksForm
        marks={marks}
        setMarks={setMarks}
        setShowResult={setShowResult}
      />

      {showResult && <ResultCard marks={marks} />}
    </div>
  );
}

export default App;
