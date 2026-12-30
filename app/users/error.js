"use client";

export default function Error({ error, retry }) {
  return (
    <div>
      <h2>Oops! Could not load the users.</h2>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}