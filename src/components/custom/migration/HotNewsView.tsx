import React from "react";
import HTMLContent from "./HTMLContent";

export default function HotNewsView({ rows }: any) {
  return (
    <div>
      {rows.map((row: any) => (
        <div key={row.id} style={{ marginBottom: 40 }}>
          <h2>{row.title}</h2>
          <p>{row.description}</p>
          <HTMLContent html={row.content} />
        </div>
      ))}
    </div>
  );
}