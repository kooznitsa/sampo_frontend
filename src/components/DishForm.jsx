import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FormSelect from './FormSelect';

const DishForm = ({ onApply }) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [fields, setFields] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    Promise.all([
      fetch(`${apiUrl}dish/filter/by_price/`).then(r => r.json()),
      fetch(`${apiUrl}dish/filter/by_station/`).then(r => r.json()),
      fetch(`${apiUrl}dish/filter/by_tag/`).then(r => r.json()),
    ]).then(([price, station, tags]) => {
      setFields([
        ...price.options,
        ...station.options,
        ...tags.options,
      ]);
    });
  }, []);

  const handleApply = (e) => {
    e.preventDefault();
    onApply(filters);

    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => params.append(key, v));
      } else if (value) {
        params.append(key, value);
      }
    });

    setSearchParams(params);
  };

  return (
    <form className="w-full max-w-xl rounded-lg bg-white p-4 mb-4 shadow space-y-4">

      <div className="flex flex-col gap-1">
        <label className="text-sm text-left font-medium text-gray-700">Поиск по фразе в названии или описании</label>

        <input
          type="text"
          placeholder="Введите текст"
          className="rounded-md border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
          value={filters.text || ''}
          onChange={(e) =>
            setFilters(prev => ({
              ...prev,
              text: e.target.value,
            }))
          }
        />
      </div>

      {fields.map(field => (
        <FormSelect
          key={field.name}
          field={field}
          value={
            filters[field.name] ??
            (field.field_type === 'multiselect' ? [] : '')
          }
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

export default DishForm;
