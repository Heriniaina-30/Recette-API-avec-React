import { useState } from "react";
import { motion } from "framer-motion";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 bg-white rounded-full shadow-md p-2 mt-0 max-w-full mx-auto border border-orange-100"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <span className="px-3 text-xl text-orange-500">🔍</span>
      <input
        type="text"
        placeholder="Ex: Poulet, Pizza, Salade..."
        className="flex-1 outline-none text-gray-700 py-3 px-3 text-base bg-transparent"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold mr-1"
      >
        Chercher
      </motion.button>
    </motion.form>
  );
}

export default SearchBar;
