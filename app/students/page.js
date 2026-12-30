import Link from "next/link";

const students = [
  { id: 1, name: "Anu" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Fathima" },
];

export default function Students() {
  return (
    <ul>
      {students.map((student) => (
        <li key={student.id}>
          <Link href={`/students/${student.id}`}>{student.name}</Link>
        </li>
      ))}
    </ul>
  );
}