import type { Marks } from "../types/Marks";

type MarksFormProps = {
  marks: Marks;
  setMarks: React.Dispatch<React.SetStateAction<Marks>>;
  setShowResult: React.Dispatch<React.SetStateAction<boolean>>;
};

function MarksForm({ marks, setMarks, setShowResult }: MarksFormProps) {
  const handleChange = (field: keyof Marks, value: string) => {
    const num = Number(value);

    if (num >= 0 && num <= 100) {
      setMarks({
        ...marks,
        [field]: value,
      });
    }
  };

  const handleCalculate = () => {
    if (
      !marks.dataScience ||
      !marks.artificialIntelligence ||
      !marks.databaseManagement ||
      !marks.computerArchitecture ||
      !marks.computerNetworks
    ) {
      alert("Please enter all subject marks");
      setShowResult(false);
      return;
    }

    setShowResult(true);
  };

  const handleClear = () => {
    setMarks({
      dataScience: "",
      artificialIntelligence: "",
      databaseManagement: "",
      computerArchitecture: "",
      computerNetworks: "",
    });

    setShowResult(false);
  };

  return (
    <div className="form-card">
      <h2>Marks Form</h2>

      <div className="subjects">
        <label>Data Science</label>
        <input
          type="number"
          value={marks.dataScience}
          onChange={(e) => handleChange("dataScience", e.target.value)}
        />
      </div>

      <div className="subjects">
        <label>Artificial Intelligence</label>
        <input
          type="number"
          value={marks.artificialIntelligence}
          onChange={(e) =>
            handleChange("artificialIntelligence", e.target.value)
          }
        />
      </div>

      <div className="subjects">
        <label>Database Management</label>
        <input
          type="number"
          value={marks.databaseManagement}
          onChange={(e) => handleChange("databaseManagement", e.target.value)}
        />
      </div>

      <div className="subjects">
        <label>Computer Architecture</label>
        <input
          type="number"
          value={marks.computerArchitecture}
          onChange={(e) => handleChange("computerArchitecture", e.target.value)}
        />
      </div>

      <div className="subjects">
        <label>Computer Networks</label>
        <input
          type="number"
          value={marks.computerNetworks}
          onChange={(e) => handleChange("computerNetworks", e.target.value)}
        />
      </div>

      <div className="button-group">
        <button onClick={handleCalculate}>Calculate Result</button>
        <button onClick={handleClear}>Clear</button>
      </div>
    </div>
  );
}

export default MarksForm;
