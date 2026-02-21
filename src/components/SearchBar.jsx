import { useEffect, useState } from "react";

export default function SearchBar({ search, setSearch }) {
  const [value, setValue] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(value);
    }, 500); // debounce 500ms

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <input
      type="text"
      placeholder="Search country..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}