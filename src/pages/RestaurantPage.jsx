import InfiniteScroll from '../components/InfiniteScroll';

function RestaurantPage() {
  return (
    <div>
      <div>
        <h1 className="p-4 text-gray-700">Рестораны</h1>
      </div>
      <InfiniteScroll uri='/api/v1/restaurant/' cardType='restaurant' />
    </div>
  );
}

export default RestaurantPage;
