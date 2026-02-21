import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import CountriesList from "./components/CountriesList";
import useCountries from "./hooks/useCountries";
import'./App.css';

export default function App() {
  const {
    countries,
    loading,
    error,
    search,
    setSearch,
    region,
    setRegion,
  } = useCountries();

  const clearFilters = () => {
    setSearch("");
    setRegion("all");
  };

  return (
  <div className="app">
    <Header />

    <div className="controls">
      <SearchBar search={search} setSearch={setSearch} />
      <FilterBar
        region={region}
        setRegion={setRegion}
        clearFilters={clearFilters}
      />
    </div>

    {loading && <p className="status">Loading countries...</p>}

    {error && (
      <div className="status">
        <p>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    )}

    {!loading && !error && countries.length === 0 && (
      <p className="status">No results found</p>
    )}

    {!loading && !error && countries.length > 0 && (
      <CountriesList countries={countries} />
    )}
  </div>
);
}