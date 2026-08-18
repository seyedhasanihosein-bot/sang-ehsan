import { useEffect, useState } from 'react';
import { getProducts } from '../services/productsApi';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  return { products, status };
}
