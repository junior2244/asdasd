type Props = {
  name: string;
  rank: string;
  unit: string;
  status: string;
};

export default function MemberCard({ name, rank, unit, status }: Props) {
  return (
    <div style={{ border: "1px solid black", margin: 10, padding: 10 }}>
      <h3>{name}</h3>
      <p>Rank: {rank}</p>
      <p>Unit: {unit}</p>
      <p>Status: {status}</p>
    </div>
  );
}
