import "@johnmorrisdotca/dotastra";
import { createRoot } from "react-dom/client";

function Title({ children, line }) {
  return (
    <>
      <h1 style={{ fontFamily: "Dotastra Nova, sans-serif", fontWeight: 700 }}>{children}</h1>
      <p style={{ fontFamily: "Dotastra Roma, sans-serif", fontWeight: 400 }}>{line}</p>
    </>
  );
}

createRoot(document.getElementById("app")).render(<Title line="BARS AND DOTS">DOTASTRA</Title>);
