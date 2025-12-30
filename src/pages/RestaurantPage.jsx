import { useState } from 'react';
import InfiniteScroll from '../components/InfiniteScroll';
import RestaurantForm from '../components/RestaurantForm';

export default function RestaurantPage() {
  const [filters, setFilters] = useState({});
  const uri = 'restaurant';

  return (
    <div className="min-w-xl">
      <div>
        <h1 className="p-4 text-gray-700">Рестораны</h1>
        <RestaurantForm onApply={setFilters} />
      </div>
      <InfiniteScroll key={uri} uri={uri} filters={filters} />
    </div>
  );
}
