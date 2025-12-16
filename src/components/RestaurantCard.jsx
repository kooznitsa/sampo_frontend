const RestaurantCard = (item) => {
  const restaurant = item;

  return (
    <div key={restaurant.id}>
      <div className='card text-left rounded-lg bg-white p-6 shadow-md outline outline-black/5 dark:bg-gray-800 mb-6'>
        <h2 className='text-2xl pb-2'><a className='!text-teal-500 hover:text-teal-400 transition-colors' href={restaurant.menu_url}>{restaurant.name}</a></h2>
        <p><strong>Адрес:</strong> {restaurant.city}, {restaurant.address}</p>
        <p><strong>Номер телефона:</strong> {restaurant.phone_number}</p>
        
        <div>
          <p><strong>Рейтинг:</strong> {restaurant.ranking.toLocaleString('ru-RU', { minimumFractionDigits: 1 })} (<span>{restaurant.num_of_reviews} оценок</span>)</p>
        </div>

        <div className='mt-4'>
          <p><strong>Ближайшие станции:</strong></p>
          <ul>
            {restaurant.nearest_stations?.map(station => (
              <li key={station.name} className='flex items-center gap-2'>
                <img className='w-6 h-6 object-contain' src={`/assets/${station.line}.webp`} alt={station.line} />
                  {station.name} — {station.distance_km.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} км
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default RestaurantCard;
