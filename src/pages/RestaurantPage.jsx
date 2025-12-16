import InfiniteScroll from '../components/InfiniteScroll';
import RestaurantCard from '../components/RestaurantCard';

function RestaurantPage() {
  return (
    <InfiniteScroll title='Рестораны' uri='/api/v1/restaurant/' card={RestaurantCard} cardType='restaurant' />
  );
}

export default RestaurantPage;
