import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FormSelect from './FormSelect';

const RestaurantForm = ({ onApply }) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [fields, setFields] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    Promise.all([
      fetch(`${apiUrl}restaurant/filter/by_num_of_reviews/`).then(r => r.json()),
      fetch(`${apiUrl}restaurant/filter/by_ranking/`).then(r => r.json()),
    ]).then(([reviews, ranking]) => {
      setFields([
        ...reviews.options,
        ...ranking.options,
      ]);
    });
  }, []);

  const handleApply = (e) => {
    e.preventDefault();
    onApply(filters);

    const params = Object.fromEntries(
      Object.entries(filters).filter(([_, v]) => v)
    );
    setSearchParams(params);
  };

  return (
    <form className="w-full max-w-xl rounded-lg bg-white p-4 mb-4 shadow space-y-4">
      {fields.map(field => (
        <FormSelect
          key={field.name}
          field={field}
          value={filters[field.name] || ''}
          onChange={(value) =>
            setFilters(prev => ({
              ...prev,
              [field.name]: value,
            }))
          }
        />
      ))}

      <button
        type="submit"
        className="w-full rounded-md bg-teal-500 py-2 text-white font-semibold hover:bg-teal-600 transition"
        onClick={handleApply}
      >
        Применить
      </button>
    </form>
  );
};

export default RestaurantForm;
