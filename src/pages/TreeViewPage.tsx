import { useLocation } from "react-router-dom";
import TreeTable from "../components/TreeTable";
import {buildTree}  from "../utils/buildTree";

const TreeViewPage = () => {
  const { state } = useLocation();

  if (!state?.csvData) {
    return <h3>No data found. Please upload CSV.</h3>;
  }

  const treeData = buildTree(state.csvData);

  return (
    <div style={{ padding: 20 }}>
      <h2>Tree Table View</h2>
      <TreeTable data={treeData} />
    </div>
  );
};

export default TreeViewPage;
