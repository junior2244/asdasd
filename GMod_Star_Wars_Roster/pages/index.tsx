import MemberCard from "../components/MemberCard";
import { useEffect, useState } from "react";

export default function Home() {
  const [roster, setRoster] = useState([]);

  useEffect(() => {
    fetch("/api/roster")
      .then(res => res.json())
      .then(data => setRoster(data));
  }, []);

  return (
    <div>
      <h1>Clone Trooper Roster</h1>
      {roster.map((trooper, i) => (
        <MemberCard key={i} {...trooper} />
      ))}
    </div>
  );
}
