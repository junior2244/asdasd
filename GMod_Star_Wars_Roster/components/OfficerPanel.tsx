import { useState } from "react";
import { ranks } from "../utils/ranks";
import { units } from "../utils/units";

export default function OfficerPanel() {
  const [form, setForm] = useState({
    name: "",
    rank: ranks[0],
    unit: units[0],
    status: "Active"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("/api/roster", {
      method: "POST",
      body: JSON.stringify(form),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) alert("Trooper added!");
  };

  return (
    <div>
      <h2>Add New Trooper</h2>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <select name="rank" onChange={handleChange}>
        {ranks.map((r) => <option key={r}>{r}</option>)}
      </select>
      <select name="unit" onChange={handleChange}>
        {units.map((u) => <option key={u}>{u}</option>)}
      </select>
      <input name="status" placeholder="Status" onChange={handleChange} />
      <button onClick={handleSubmit}>Add Trooper</button>
    </div>
  );
}
