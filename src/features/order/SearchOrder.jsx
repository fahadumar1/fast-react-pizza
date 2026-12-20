import { useState } from "react";
import { useNavigate } from "react-router";
const SearchOrder = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const handleSubmission = (e) => {
    e.preventDefault();
    if (!query) {
      return;
    }
    navigate(`/order/${query}`);
    setQuery("");
  };
  return (
    <form onSubmit={handleSubmission}>
      <input
        type="search"
        placeholder="Search order #"
        value={query}
        className="input w-28 bg-yellow-100 capitalize sm:w-64 sm:focus:w-72"
        onChange={(e) => setQuery(e.target.value)}
        required
      />
    </form>
  );
};

export default SearchOrder;
