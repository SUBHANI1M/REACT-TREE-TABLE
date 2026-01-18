import Papa from "papaparse";

export interface CsvRow {
  Category: string;
  "Sub Category 1": string;
  "Sub Category 2": string;
  "Item Code": string;
  Quantity: string;
  Rate: string;
}

export function parseCSV(
  file: File,
  callback: (data: CsvRow[]) => void
): void {
  Papa.parse<CsvRow>(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      callback(results.data);
    }
  });
}
