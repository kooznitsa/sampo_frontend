function FormSelect({ field, value, onChange }) {
  const isMulti = field.field_type === 'multiselect';

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-left  font-medium text-gray-700">{field.text}</label>

      <select
        multiple={isMulti}
        className="rounded-md border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
        value={value}
        onChange={(e) => {
          if (!isMulti) {
            onChange(e.target.value);
          } else {
            const selected = Array.from(e.target.selectedOptions).map(o => o.value);
            onChange(selected);
          }
        }}
      >
        {!isMulti && <option value="">Не выбрано</option>}

        {field.options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FormSelect;
