export default function handler(req, res) {
  const { password } = req.body;
  res.status(200).json(password === "order66");
}
