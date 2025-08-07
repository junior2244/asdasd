import fs from "fs";
import path from "path";

const filePath = path.resolve("./data/roster.json");

export default function handler(req, res) {
  if (req.method === "GET") {
    const data = fs.readFileSync(filePath, "utf-8");
    res.status(200).json(JSON.parse(data));
  } else if (req.method === "POST") {
    const newTrooper = req.body;
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    data.push(newTrooper);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    res.status(200).json({ success: true });
  }
}
