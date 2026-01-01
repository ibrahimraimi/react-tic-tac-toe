import { useState } from "react";

export function MyButton({ count, onClick }: { count: number }) {
  return <button onClick={onClick}>Click</button>;
}
