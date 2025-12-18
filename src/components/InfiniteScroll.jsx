import { useEffect, useRef, useState, useCallback } from 'react';
import axios from 'axios';
import RestaurantCard from './RestaurantCard';

const LIMIT = 10;

const cards = {
  restaurant: RestaurantCard,
};

export default function InfiniteScroll({ uri, cardType }) {
  const apiUrl = import.meta.env.VITE_API_URL;
  const Card = cards[cardType];

  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const offsetRef = useRef(0);
  const fetchingRef = useRef(false);
  const observerRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (fetchingRef.current || !hasMore) return;

    fetchingRef.current = true;

    try {
      const { data } = await axios.get(
        `${apiUrl}${uri}?limit=${LIMIT}&offset=${offsetRef.current}`
      );

      const newItems = data.results ?? [];

      setItems(prev => [...prev, ...newItems]);
      offsetRef.current += LIMIT;

      if (newItems.length < LIMIT) {
        setHasMore(false);
      }
    } catch (e) {
      console.error(e);
      setHasMore(false);
    } finally {
      fetchingRef.current = false;
    }
  }, [apiUrl, uri, hasMore]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const lastItemRef = useCallback(
    node => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) fetchData();
      });

      if (node) observerRef.current.observe(node);
    },
    [fetchData]
  );

  return (
    <div>
      {items.map((item, i) => (
        <div
          key={item.id}
          ref={i === items.length - 1 ? lastItemRef : null}
        >
          <Card {...item} />
        </div>
      ))}

      {hasMore && <div>Загружаются карточки...</div>}
      {!hasMore && <div>Вы дошли до конца страницы.</div>}
    </div>
  );
}
