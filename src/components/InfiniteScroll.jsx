import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import DishCard from './DishCard';
import RestaurantCard from './RestaurantCard';

const LIMIT = 10;

const cards = {
  dish: DishCard,
  restaurant: RestaurantCard,
};

function InfiniteScroll({ uri, filters }) {
  const apiUrl = import.meta.env.VITE_API_URL;
  const Card = cards[uri];

  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const offsetRef = useRef(0);
  const fetchingRef = useRef(false);
  const observerRef = useRef(null);

  const buildQuery = (filters) =>
    new URLSearchParams(
      Object.entries(filters).filter(([_, v]) => v)
    ).toString();

  const fetchData = useCallback(async (isNewFilter = false) => {
    if (fetchingRef.current || !hasMore && !isNewFilter) return;

    fetchingRef.current = true;
    if (isNewFilter) setLoading(true);

    const query = buildQuery(filters);

    try {
      const { data } = await axios.get(
        `${apiUrl}${uri}/?limit=${LIMIT}&offset=${offsetRef.current}&${query}`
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
      if (isNewFilter) setLoading(false);
    }
  }, [apiUrl, uri, hasMore, filters]);

  useEffect(() => {
    setItems([]);
    offsetRef.current = 0;
    setHasMore(true);
    fetchData(true);
  }, [filters, uri]);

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

      {loading && <div>Загружаются карточки...</div>}
      {!loading && items.length === 0 && <div>Ничего не найдено.</div>}
      {!loading && items.length > 0 && hasMore && fetchingRef.current && <div>Загружаются карточки...</div>}
      {!loading && items.length > 0 && !hasMore && <div>Вы дошли до конца страницы.</div>}
    </div>
  );
};

export default InfiniteScroll;
