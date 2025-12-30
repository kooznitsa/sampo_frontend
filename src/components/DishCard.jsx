const DishCard = (dish) => {
  return (
    <div className="card max-w-xl text-left rounded-lg bg-white p-6 shadow-md outline outline-black/5 dark:bg-gray-800 mb-6">
      <h2 className="text-2xl pb-2">{dish.name}</h2>
      <p><strong>Цена: </strong>{dish.price.amount} ₽</p>
      {dish.weight && dish.weight_unit && (
        <p><strong>Вес: </strong>{dish.weight} {dish.weight_unit}</p>
      )}
      {dish.quantity && (
        <p><strong>Количество: </strong>{dish.quantity} шт.</p>
      )}
      {dish.comment && (
        <p><strong>Описание: </strong>{dish.comment}</p>
      )}
      <p><strong>Ресторан: </strong><a className="!text-teal-500 hover:text-teal-400 transition-colors" href={dish.restaurant.menu_url}>{dish.restaurant.name}</a></p>
      <p><strong>Адрес ресторана: </strong>{dish.restaurant.address}</p>

      <div className="mt-4">
        <p><strong>Ближайшие станции:</strong></p>
        <ul>
          {dish.restaurant.nearest_stations?.map(station => (
            <li key={station.id} className="flex items-center gap-2">
              <img className="w-6 h-6 object-contain" src={`/assets/${station.line}.webp`} alt={station.line} />
                {station.name} — {station.distance_km.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} км
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DishCard;
