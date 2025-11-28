import { createContext, useState, ReactNode } from "react";

interface SizeContextProps {
  size: "small" | "medium" | "large";
  setSize: (size: "small" | "medium" | "large") => void;
}

export const SizeContext = createContext<SizeContextProps>({
  size: "medium",
  setSize: () => {},
});

export function SizeProvider({ children }: { children: ReactNode }) {
  const [size, setSize] = useState<"small" | "medium" | "large">("medium");

  return (
    <SizeContext.Provider value={{ size, setSize }}>
      {children}
    </SizeContext.Provider>
  );
}
