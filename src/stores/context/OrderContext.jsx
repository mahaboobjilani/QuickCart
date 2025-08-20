import { createContext, useContext, useState, useEffect } from "react";
import { useUser } from "./UserContext"; // adjust path if needed

const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const { user } = useUser();

  // Load from localStorage on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders"));
    setOrders(stored);
  }, []);

  // Save to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (items) => {
    const newOrder = {
      id: Date.now(),
      items,
      orderedBy: user?.id,
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [...prev, newOrder]);
  };

  return (
    <OrdersContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);
