import { useEffect, useState } from "react";

export default function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);

      try {
        let url = "https://restcountries.com/v3.1/all";

        if (region !== "all") {
          url = `https://restcountries.com/v3.1/region/${region}`;
        }

        if (search.length >= 2) {
          url = `https://restcountries.com/v3.1/name/${search}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch countries");

        const data = await res.json();

        // ✅ sort by population (bonus)
        const sorted = data.sort(
          (a, b) => (b.population || 0) - (a.population || 0)
        );

        setCountries(sorted);
      } catch (err) {
        setError(err.message);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [search, region]);

  return {
    countries,
    loading,
    error,
    search,
    setSearch,
    region,
    setRegion,
  };
}