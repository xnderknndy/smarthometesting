import { useEffect, useState } from "react";

export default function Temperature() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://joyyaries.pythonanywhere.com/temperature")
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error(err));
  }, []);

  if (!data) return <p>Loading temperature...</p>;

  return (
    <div>
      <h1>Current Temperature</h1>
      <p>{data.temperature}°{data.unit}</p>
      <small>{data.timestamp}</small>
    </div>
  );
}
