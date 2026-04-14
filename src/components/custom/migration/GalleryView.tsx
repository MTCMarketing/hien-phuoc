import React from "react";
import HTMLContent from "./HTMLContent";

export default function GalleryView({ rows }: any) {
  return (
    <div>
      {rows.map((row: any) => (
        <HTMLContent key={row.id} html={row.meta_value} />
      ))}
    </div>
  );
}