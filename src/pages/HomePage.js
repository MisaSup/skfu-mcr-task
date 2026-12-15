import Header from "../widgets/Header.js";
import Navigation from "../widgets/Navigation.js";
import MainContent from "../widgets/MainContent.js";
import Footer from "../widgets/Footer.js";
export default function HomePage() {
  return [Header(), Navigation(), MainContent(), Footer()].join("");
}
