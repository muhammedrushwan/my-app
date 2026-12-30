import { Suspense } from "react";

const students = [
  { id: 1, name: "Anu" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Fathima" },
];

export default function StudentPage({ params }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Student params={params} />
    </Suspense>
  );
}

async function Student({ params }) {
  const { id } = await params;

  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return <h1>Student not found</h1>;
  }

  return <h1>This is {student.name}</h1>;
}