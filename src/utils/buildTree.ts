import type { CsvRow } from "./csvParser";

interface TreeItem {
  itemCode: string;
  quantity: number;
  rate: number;
}

type TreeLevel = {
  [key: string]: TreeLevel | TreeItem[];
};

export function buildTree(data: CsvRow[]): TreeLevel {
  const tree: TreeLevel = {};

  data.forEach(item => {
    const category = item.Category;
    const sub1 = item["Sub Category 1"];
    const sub2 = item["Sub Category 2"];

    if (!tree[category]) tree[category] = {};
    if (!(tree[category] as TreeLevel)[sub1]) {
      (tree[category] as TreeLevel)[sub1] = {};
    }
    if (!((tree[category] as TreeLevel)[sub1] as TreeLevel)[sub2]) {
      ((tree[category] as TreeLevel)[sub1] as TreeLevel)[sub2] = [];
    }

    (((tree[category] as TreeLevel)[sub1] as TreeLevel)[sub2] as TreeItem[])
      .push({
        itemCode: item["Item Code"],
        quantity: Number(item.Quantity),
        rate: Number(item.Rate)
      });
  });

  return tree;
}
