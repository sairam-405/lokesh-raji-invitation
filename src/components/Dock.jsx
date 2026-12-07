import { useNavigate } from "react-router-dom";
import { useContent } from "../i18n.jsx";

export default function Dock() {
  const navigate = useNavigate();
  const content = useContent();
  return (
    <nav className="dock">
      <button className="on">{content.dock.invite}</button>
      {/* opens the first screen again, lights off */}
      <button onClick={() => navigate("/")}>{content.dock.bridge}</button>
    </nav>
  );
}
