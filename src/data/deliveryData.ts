import type { DeliveryPartner } from '../types/delivery';
import type { OrderSnapshot } from '../types/order';
import { MENU_ITEMS } from './menuData';
import { MADURAI_SLOTS } from './slotData';

export const INITIAL_DELIVERY_PARTNERS: DeliveryPartner[] = [
  {
    id: 'partner-1',
    name: 'Muthu Kumar',
    phone: '+91 94431 12345',
    vehicleNo: 'TN 59 AB 1234',
    vehicleType: 'TVS Jupiter (Red)',
    status: 'on_delivery',
    activeOrdersCount: 1,
    rating: 4.9,
    avatar: 'M',
    currentArea: 'TVS Nagar / Bypass Road',
  },
  {
    id: 'partner-2',
    name: 'Ramesh Raja',
    phone: '+91 98421 67890',
    vehicleNo: 'TN 59 CD 5678',
    vehicleType: 'Honda Activa 6G (Black)',
    status: 'available',
    activeOrdersCount: 0,
    rating: 4.8,
    avatar: 'R',
    currentArea: 'West Masi Street / Temple Area',
  },
  {
    id: 'partner-3',
    name: 'Karthik S',
    phone: '+91 97890 23456',
    vehicleNo: 'TN 59 EF 9012',
    vehicleType: 'Hero Splendor (Blue)',
    status: 'on_delivery',
    activeOrdersCount: 1,
    rating: 4.95,
    avatar: 'K',
    currentArea: 'KK Nagar / Anna Nagar',
  },
  {
    id: 'partner-4',
    name: 'Senthil Nathan',
    phone: '+91 96554 34567',
    vehicleNo: 'TN 59 GH 3456',
    vehicleType: 'TVS Heavy Duty XL (Green)',
    status: 'available',
    activeOrdersCount: 0,
    rating: 4.75,
    avatar: 'S',
    currentArea: 'Madurai Junction / Periyar',
  },
  {
    id: 'partner-5',
    name: 'Saravanan M',
    phone: '+91 95001 45678',
    vehicleNo: 'TN 59 JK 7890',
    vehicleType: 'Honda Dio (Matte Grey)',
    status: 'available',
    activeOrdersCount: 0,
    rating: 4.85,
    avatar: 'S',
    currentArea: 'Bypass Road Kitchen Base',
  },
];

export const INITIAL_MOCK_ORDERS: OrderSnapshot[] = [
  {
    orderId: 'APM-LD-94812',
    items: [
      { item: MENU_ITEMS[0], quantity: 2 }, // Mini Saffron Jangiri
      { item: MENU_ITEMS[4], quantity: 1 }, // Special Karupatti Halwa
    ],
    subtotal: 580,
    deliveryFee: 0,
    total: 580,
    slot: MADURAI_SLOTS[2], // 4:00 PM – 6:00 PM
    address: {
      id: 'addr-demo-1',
      tag: 'Home',
      fullName: 'Sanjay Kumar',
      fullAddress: '14 Bypass Road, Near TVS Nagar, Madurai',
      pincode: '625016',
      contactNumber: '+91 98765 43210',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    status: 'out_for_delivery',
    assignedPartner: INITIAL_DELIVERY_PARTNERS[0], // Muthu Kumar
    customerName: 'Sanjay Kumar',
    customerPhone: '+91 98765 43210',
    estimatedDeliveryTime: '5:15 PM today',
    adminNotes: 'Customer requested quick dispatch if possible.',
    timeline: [
      { status: 'placed', label: 'Order Placed', timestamp: '4:10 PM', completed: true },
      { status: 'confirmed', label: 'Confirmed by Kitchen', timestamp: '4:12 PM', completed: true },
      { status: 'preparing', label: 'Kitchen Preparing Delicacies', timestamp: '4:15 PM', completed: true },
      { status: 'picked_up', label: 'Picked Up by Delivery Partner', timestamp: '4:35 PM', completed: true, note: 'Muthu Kumar picked up from kitchen' },
      { status: 'out_for_delivery', label: 'Out for Delivery', timestamp: '4:40 PM', completed: true, note: 'Rider on the way to TVS Nagar' },
      { status: 'delivered', label: 'Delivered to Doorstep', completed: false },
    ],
  },
  {
    orderId: 'APM-LD-88301',
    items: [
      { item: MENU_ITEMS[1], quantity: 1 }, // Madurai Special Milk Peda
      { item: MENU_ITEMS[8], quantity: 2 }, // Spl Kara Sev
    ],
    subtotal: 440,
    deliveryFee: 0,
    total: 440,
    slot: MADURAI_SLOTS[2], // 4:00 PM – 6:00 PM
    address: {
      id: 'addr-demo-2',
      tag: 'Work',
      fullName: 'Anitha R',
      fullAddress: '42 West Masi Street, Opp. Meenakshi Temple, Madurai',
      pincode: '625001',
      contactNumber: '+91 98765 43211',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: 'preparing',
    assignedPartner: INITIAL_DELIVERY_PARTNERS[1], // Ramesh Raja
    customerName: 'Anitha R',
    customerPhone: '+91 98765 43211',
    estimatedDeliveryTime: '5:45 PM today',
    adminNotes: 'Pack halwa in eco box.',
    timeline: [
      { status: 'placed', label: 'Order Placed', timestamp: '3:50 PM', completed: true },
      { status: 'confirmed', label: 'Confirmed by Kitchen', timestamp: '3:52 PM', completed: true },
      { status: 'preparing', label: 'Kitchen Preparing Delicacies', timestamp: '4:00 PM', completed: true, note: 'Freshly packing halwa and sev' },
      { status: 'picked_up', label: 'Picked Up by Delivery Partner', completed: false },
      { status: 'out_for_delivery', label: 'Out for Delivery', completed: false },
      { status: 'delivered', label: 'Delivered to Doorstep', completed: false },
    ],
  },
  {
    orderId: 'APM-LD-74190',
    items: [
      { item: MENU_ITEMS[2], quantity: 3 }, // Ghee Mysore Pak
    ],
    subtotal: 660,
    deliveryFee: 0,
    total: 660,
    slot: MADURAI_SLOTS[3], // 7:00 PM – 9:00 PM
    address: {
      id: 'addr-demo-3',
      tag: 'Home',
      fullName: 'Meenakshi Sundaram',
      fullAddress: '88 KK Nagar 8th East Street, Madurai',
      pincode: '625020',
      contactNumber: '+91 99400 11223',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    status: 'confirmed',
    assignedPartner: INITIAL_DELIVERY_PARTNERS[2], // Karthik S
    customerName: 'Meenakshi Sundaram',
    customerPhone: '+91 99400 11223',
    estimatedDeliveryTime: '7:30 PM today',
    timeline: [
      { status: 'placed', label: 'Order Placed', timestamp: '4:25 PM', completed: true },
      { status: 'confirmed', label: 'Confirmed by Kitchen', timestamp: '4:27 PM', completed: true },
      { status: 'preparing', label: 'Kitchen Preparing Delicacies', completed: false },
      { status: 'picked_up', label: 'Picked Up by Delivery Partner', completed: false },
      { status: 'out_for_delivery', label: 'Out for Delivery', completed: false },
      { status: 'delivered', label: 'Delivered to Doorstep', completed: false },
    ],
  },
];
