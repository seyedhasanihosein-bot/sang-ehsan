import { useEffect, useState } from 'react';
import { getOrders, updateOrderStatus } from '../services/adminApi';

export function useAdminOrders() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    getOrders()
      .then((data) => {
        setOrders(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  async function changeStatus(orderId, nextStatus) {
    try {
      const updatedOrder = await updateOrderStatus(orderId, nextStatus);
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId ? updatedOrder : order,
        ),
      );
    } catch {
      setStatus('error');
    }
  }

  return { orders, status, changeStatus };
}
