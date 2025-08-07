import { useState } from "react";
import OfficerPanel from "../components/OfficerPanel";

export default function OfficerPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ password }),
      headers: { "Content-Type": "application/json" },
    });
    if (await res.json()) setAuthenticated(true);
    else alert("Incorrect password");
  };

  return authenticated ? (
    <OfficerPanel />
  ) : (
    <div>
      <h2>Officer Login</h2>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Enter</button>
    </div>
  );
}
