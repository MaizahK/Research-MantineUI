import { ReactGrid } from "@silevis/reactgrid";
import { useRef, useState } from "react";
import FormulaBar from "./FormulaBar";

const COLS = ["A", "B", "C", "D"];

function evalFormula(expr, data) {
  if (!expr.startsWith("=")) return expr;

  let f = expr.slice(1);

  // Replace cell refs with values
  f = f.replace(/[A-D][1-9]/g, (ref) => Number(data[ref] || 0));

  // SUM()
  if (f.startsWith("SUM")) {
    const inside = f.match(/\((.*)\)/)[1];
    return inside.split(",").reduce((a, b) => a + Number(b), 0);
  }

  try {
    return eval(f);
  } catch {
    return "ERR";
  }
}

export default function SpreadsheetPage() {
  const [data, setData] = useState({ A1: "10", B1: "20", C1: "=A1+B1" });
  const [selected, setSelected] = useState("A1");
  const undoStack = useRef([]);
  const redoStack = useRef([]);

  function commit(newData) {
    undoStack.current.push(data);
    redoStack.current = [];
    setData(newData);
  }

  function undo() {
    if (!undoStack.current.length) return;
    redoStack.current.push(data);
    setData(undoStack.current.pop());
  }

  function redo() {
    if (!redoStack.current.length) return;
    undoStack.current.push(data);
    setData(redoStack.current.pop());
  }

  window.undo = undo;
  window.redo = redo;
  window.exportSheet = () =>
    alert(JSON.stringify(data, null, 2));

  const columns = [
    { columnId: "row", width: 50 },
    ...COLS.map((c) => ({ columnId: c, width: 120 }))
  ];

  const rows = [
    {
      rowId: "header",
      cells: [
        { type: "header", text: "" },
        ...COLS.map((c) => ({ type: "header", text: c }))
      ]
    },
    ...[1, 2, 3, 4].map((r) => ({
      rowId: String(r),
      cells: [
        { type: "header", text: String(r) },
        ...COLS.map((c) => ({
          type: "text",
          text: String(evalFormula(data[`${c}${r}`] || "", data))
        }))
      ]
    }))
  ];

  function onCellsChanged(changes) {
    const updated = { ...data };
    changes.forEach(({ rowId, columnId, newCell }) => {
      if (columnId !== "row") {
        updated[`${columnId}${rowId}`] = newCell.text;
        setSelected(`${columnId}${rowId}`);
      }
    });
    commit(updated);
  }

  return (
    <>
      <FormulaBar
        value={data[selected]}
        onChange={(v) =>
          commit({ ...data, [selected]: v })
        }
      />

      <ReactGrid
        rows={rows}
        columns={columns}
        onCellsChanged={onCellsChanged}
      />
    </>
  );
}
