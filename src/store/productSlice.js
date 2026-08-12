import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 1,
    name: "Royal Chocolate Fudge Cake",
    category: "Cakes",
    price: 32.00,
    desc: "Rich Belgian chocolate sponge layered with decadent fudge frosting and decorated with chocolate curls.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: true
  },
  {
    id: 2,
    name: "Classic Butter Croissant",
    category: "Pastries",
    price: 4.50,
    desc: "Flaky, golden-brown French pastry made with premium churned butter, baked fresh every morning.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: true
  },
  {
    id: 3,
    name: "Artisanal Sourdough Boule",
    category: "Breads",
    price: 7.00,
    desc: "Naturally fermented 36-hour sourdough with a blistered crust and an airy, chewy crumb structure.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: false
  },
  {
    id: 4,
    name: "Gourmet Strawberry Tart",
    category: "Cakes",
    price: 18.50,
    desc: "Crisp sweet pastry shell filled with vanilla pastry cream and topped with fresh glazed strawberries.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: false
  },
  {
    id: 5,
    name: "Belgian Chocolate Chip Cookies",
    category: "Cookies",
    price: 3.50,
    desc: "Soft-baked cookies loaded with milk and dark Belgian chocolate chunks, finished with sea salt flakes.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: true
  },
  {
    id: 6,
    name: "Assorted Parisian Macarons",
    category: "Pastries",
    price: 14.00,
    desc: "Box of 6 delicate almond meringue shells filled with raspberry, pistachio, and chocolate ganache.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&auto=format&fit=crop&q=60",
    inStock: false,
    isBestseller: false
  },
  {
    id: 7,
    name: "Wild Blueberry Streusel Muffin",
    category: "Pastries",
    price: 3.80,
    desc: "Moist vanilla muffin bursting with wild blueberries and crowned with a crunchy cinnamon brown sugar streusel.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&auto=format&fit=crop&q=60",
    inStock: true,
    isBestseller: false
  }
];

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: initialProducts,
    orders: [
      {
        id: "ORD-9481",
        date: "2026-08-09",
        customer: "Sarah Jenkins",
        items: "1x Royal Chocolate Fudge Cake, 2x Classic Butter Croissant",
        total: 41.00,
        status: "completed"
      },
      {
        id: "ORD-9482",
        date: "2026-08-09",
        customer: "Michael Chen",
        items: "3x Belgian Chocolate Chip Cookies",
        total: 10.50,
        status: "pending"
      }
    ],
    salesStats: {
      revenue: 51.50,
      ordersCount: 2,
      soldItemsCount: 6
    }
  },
  reducers: {
    toggleStock(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.inStock = !item.inStock;
      }
    },
    addOrder(state, action) {
      state.orders.unshift(action.payload);
      state.salesStats.revenue += action.payload.total;
      state.salesStats.ordersCount += 1;
      state.salesStats.soldItemsCount += action.payload.itemCount;
    },
    completeOrder(state, action) {
      const order = state.orders.find(o => o.id === action.payload);
      if (order) {
        order.status = 'completed';
      }
    }
  }
});

export const { toggleStock, addOrder, completeOrder } = productSlice.actions;
export default productSlice.reducer;
