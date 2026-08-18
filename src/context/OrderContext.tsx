import type { ReactNode, FC } from 'react';
import { createContext, useContext, useState, useEffect } from 'react';
import type { OrderSnapshot } from '../types/order';
import type { DeliveryPartner, OrderStatus, OrderTimelineStep } from '../types/delivery';
import { INITIAL_DELIVERY_PARTNERS, INITIAL_MOCK_ORDERS } from '../data/deliveryData';

const STORAGE_KEYS = {
  ALL_ORDERS: 'apm_local_delivery_all_orders',
  PARTNERS: 'apm_local_delivery_partners',
};

const DEFAULT_TIMELINE_LABELS: Record<OrderStatus, string> = {
  placed: 'Order Placed',
  confirmed: 'Confirmed by Kitchen',
  preparing: 'Kitchen Preparing Delicacies',
  picked_up: 'Picked Up by Delivery Partner',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered to Doorstep',
  cancelled: 'Order Cancelled',
};

const STATUS_ORDER: OrderStatus[] = [
  'placed',
  'confirmed',
  'preparing',
  'picked_up',
  'out_for_delivery',
  'delivered',
];

export interface OrderContextType {
  allOrders: OrderSnapshot[];
  deliveryPartners: DeliveryPartner[];
  addOrderToSystem: (order: OrderSnapshot) => void;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, note?: string) => void;
  assignPartnerToOrder: (orderId: string, partnerId: string) => void;
  togglePartnerStatus: (partnerId: string, status: 'available' | 'on_delivery' | 'offline') => void;
  getOrderById: (orderId: string) => OrderSnapshot | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: FC<{ children: ReactNode }> = ({ children }) => {
  // Rehydrate Orders List from localStorage or default to INITIAL_MOCK_ORDERS
  const [allOrders, setAllOrders] = useState<OrderSnapshot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ALL_ORDERS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return INITIAL_MOCK_ORDERS;
    } catch {
      return INITIAL_MOCK_ORDERS;
    }
  });

  // Rehydrate Delivery Partners List
  const [deliveryPartners, setDeliveryPartners] = useState<DeliveryPartner[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PARTNERS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return INITIAL_DELIVERY_PARTNERS;
    } catch {
      return INITIAL_DELIVERY_PARTNERS;
    }
  });

  // Sync Orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ALL_ORDERS, JSON.stringify(allOrders));
    } catch (e) {
      console.warn('Failed to save orders to localStorage:', e);
    }
  }, [allOrders]);

  // Sync Partners to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(deliveryPartners));
    } catch (e) {
      console.warn('Failed to save partners to localStorage:', e);
    }
  }, [deliveryPartners]);

  // Helper to build Timeline for an order
  const buildUpdatedTimeline = (
    currentTimeline: OrderTimelineStep[],
    newStatus: OrderStatus,
    note?: string
  ): OrderTimelineStep[] => {
    const targetIdx = STATUS_ORDER.indexOf(newStatus);
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    return STATUS_ORDER.map((status, idx) => {
      const existingStep = currentTimeline.find((t) => t.status === status);
      const isCompleted = targetIdx >= 0 && idx <= targetIdx;

      return {
        status,
        label: DEFAULT_TIMELINE_LABELS[status],
        timestamp: isCompleted
          ? existingStep?.timestamp || nowTime
          : undefined,
        completed: isCompleted,
        note: status === newStatus && note ? note : existingStep?.note,
      };
    });
  };

  // Add a newly placed customer order
  const addOrderToSystem = (order: OrderSnapshot) => {
    // Ensure order has timeline
    const orderWithTimeline: OrderSnapshot = {
      ...order,
      status: order.status || 'placed',
      timeline: order.timeline || buildUpdatedTimeline([], 'placed'),
    };

    setAllOrders((prev) => [orderWithTimeline, ...prev.filter((o) => o.orderId !== order.orderId)]);
  };

  // Update Status of an Order
  const updateOrderStatus = (orderId: string, newStatus: OrderStatus, note?: string) => {
    setAllOrders((prev) =>
      prev.map((order) => {
        if (order.orderId !== orderId) return order;

        const updatedTimeline = buildUpdatedTimeline(order.timeline || [], newStatus, note);

        return {
          ...order,
          status: newStatus,
          timeline: updatedTimeline,
        };
      })
    );
  };

  // Assign Delivery Partner to an Order
  const assignPartnerToOrder = (orderId: string, partnerId: string) => {
    const partner = deliveryPartners.find((p) => p.id === partnerId);
    if (!partner) return;

    setAllOrders((prev) =>
      prev.map((order) => {
        if (order.orderId !== orderId) return order;
        return {
          ...order,
          assignedPartner: partner,
          // Auto advance to picked_up or confirmed if partner assigned
          status: order.status === 'placed' ? 'confirmed' : order.status,
        };
      })
    );

    // Update partner active orders count
    setDeliveryPartners((prev) =>
      prev.map((p) => {
        if (p.id === partnerId) {
          return { ...p, status: 'on_delivery', activeOrdersCount: p.activeOrdersCount + 1 };
        }
        return p;
      })
    );
  };

  // Toggle Partner Online Status
  const togglePartnerStatus = (
    partnerId: string,
    status: 'available' | 'on_delivery' | 'offline'
  ) => {
    setDeliveryPartners((prev) =>
      prev.map((p) => (p.id === partnerId ? { ...p, status } : p))
    );
  };

  const getOrderById = (orderId: string) => {
    return allOrders.find((o) => o.orderId.toLowerCase() === orderId.toLowerCase());
  };

  return (
    <OrderContext.Provider
      value={{
        allOrders,
        deliveryPartners,
        addOrderToSystem,
        updateOrderStatus,
        assignPartnerToOrder,
        togglePartnerStatus,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
