import { createRoot } from "react-dom/client";
import { Dicestribution } from "./components/dice-roller";
import "./globals.css";

createRoot(document.getElementById("root")!).render(<Dicestribution />);
