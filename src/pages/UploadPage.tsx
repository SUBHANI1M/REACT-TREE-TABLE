import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { parseCSV } from "../utils/csvParser";

const UploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!file) {
      alert("Please upload a CSV file");
      return;
    }

    parseCSV(file, (data: any) => {
      navigate("/tree", { state: { csvData: data } });
    });
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Upload CSV File</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default UploadPage;
