import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import RestaurantCard from './RestaurantCard';

const LIMIT = 10;

const cards = {
  restaurant: RestaurantCard,
};

const InfiniteScroll = (props) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [items, setItems] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef();
  const CardComponent = cards[props.cardType];

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(
        `${apiUrl}${props.uri}?limit=${LIMIT}&offset=${offset}`
      );
      const newItems = response.data.results;

      setItems((prevItems) => [...prevItems, ...newItems]);
      setOffset((prevOffset) => prevOffset + LIMIT);

      if (newItems.length < LIMIT) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setHasMore(false);
    }
  }, [offset]);

  useEffect(() => {
    fetchData();
  }, []);

  const lastItemRef = useCallback(node => {
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchData();
      }
    });
    if (node) observer.current.observe(node);
  }, [hasMore, fetchData]);

  return (
    <div>
      <h1 className='p-4 text-gray-700'>{props.title}</h1>
      {items.map((item, index) => (
        <div key={item.id} ref={index === items.length - 1 ? lastItemRef : null}>
          <CardComponent {...item} />
        </div>
      ))}
      {hasMore && <div>Загружаются карточки...</div>}
      {!hasMore && <div>Вы дошли до конца страницы.</div>}
    </div>
  );
};

export default InfiniteScroll;
