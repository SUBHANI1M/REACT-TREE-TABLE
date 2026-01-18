import { useState } from "react";

interface Item {
  itemCode: string;
  quantity: number;
  rate: number;
}

type TreeLevel = {
  [key: string]: TreeLevel | Item[];
};

interface TreeTableProps {
  data: TreeLevel;
}

const TreeTable = ({ data }: TreeTableProps) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <table border={1} width="100%" cellPadding={8}>
      <thead>
        <tr>
          <th>Category / Item</th>
          <th>Qty</th>
          <th>Rate</th>
        </tr>
      </thead>

      <tbody>
        {Object.entries(data).map(([cat, sub1]) => (
          <>
            <tr onClick={() => toggle(cat)}>
              <td><strong>▶ {cat}</strong></td>
              <td></td>
              <td></td>
            </tr>

            {expanded[cat] &&
              Object.entries(sub1 as TreeLevel).map(([s1, sub2]) => (
                <>
                  <tr onClick={() => toggle(cat + s1)}>
                    <td style={{ paddingLeft: 20 }}>▶ {s1}</td>
                    <td></td>
                    <td></td>
                  </tr>

                  {expanded[cat + s1] &&
                    Object.entries(sub2 as TreeLevel).map(([s2, items]) => (
                      <>
                        <tr onClick={() => toggle(cat + s1 + s2)}>
                          <td style={{ paddingLeft: 40 }}>▶ {s2}</td>
                          <td></td>
                          <td></td>
                        </tr>

                        {expanded[cat + s1 + s2] &&
                          (items as Item[]).map(item => (
                            <tr key={item.itemCode}>
                              <td style={{ paddingLeft: 60 }}>
                                {item.itemCode}
                              </td>
                              <td>{item.quantity}</td>
                              <td>{item.rate}</td>
                            </tr>
                          ))}
                      </>
                    ))}
                </>
              ))}
          </>
        ))}
      </tbody>
    </table>
  );
};

export default TreeTable;
