import { useState } from 'react';
import InfiniteScroll from '../components/InfiniteScroll';
import DishForm from '../components/DishForm';

function DishPage() {
  const [filters, setFilters] = useState({});
  const uri = 'dish';

  return (
    <div className="min-w-xl">
      <div>
        <h1 className="p-4 text-gray-700">Блюда</h1>
        <DishForm onApply={setFilters} />
      </div>
      <InfiniteScroll key={uri} uri={uri} filters={filters} />
    </div>
  );
};

export default DishPage;
