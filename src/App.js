import React from "react";
import A from "./A";
import { context } from "./createcontext";

export default function App() {
  return (
    <context.Provider value={1}>
      <A />
    </context.Provider>
  );
}
