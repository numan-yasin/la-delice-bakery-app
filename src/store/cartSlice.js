import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
    appliedPromo: null,
    discountPercent: 0,
  },
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      
      let existingItemIndex = -1;
      
      if (newItem.isCustom) {
        existingItemIndex = state.items.findIndex(
          item => 
            item.id === newItem.id &&
            item.customDetails.size === newItem.customDetails.size &&
            item.customDetails.flavor === newItem.customDetails.flavor &&
            item.customDetails.frosting === newItem.customDetails.frosting &&
            item.customDetails.topping === newItem.customDetails.topping &&
            item.customDetails.message === newItem.customDetails.message
        );
      } else {
        existingItemIndex = state.items.findIndex(item => item.id === newItem.id);
      }
      
      if (existingItemIndex === -1) {
        state.items.push({
          ...newItem,
          quantity: 1,
          itemTotal: newItem.price
        });
      } else {
        const existingItem = state.items[existingItemIndex];
        existingItem.quantity += 1;
        existingItem.itemTotal = existingItem.quantity * existingItem.price;
      }
      
      state.totalQuantity += 1;
      state.totalPrice += newItem.price;
    },
    
    removeFromCart(state, action) {
      const itemKey = action.payload;
      
      let itemIndex = -1;
      if (typeof itemKey === 'object') {
        itemIndex = state.items.findIndex(
          item => 
            item.id === itemKey.id && 
            JSON.stringify(item.customDetails) === JSON.stringify(itemKey.customDetails)
        );
      } else {
        itemIndex = state.items.findIndex(item => item.id === itemKey && !item.isCustom);
      }
      
      if (itemIndex !== -1) {
        const item = state.items[itemIndex];
        state.totalQuantity -= 1;
        state.totalPrice -= item.price;
        
        if (item.quantity === 1) {
          state.items.splice(itemIndex, 1);
        } else {
          item.quantity -= 1;
          item.itemTotal = item.quantity * item.price;
        }
      }
    },
    
    deleteFromCart(state, action) {
      const itemKey = action.payload;
      
      let itemIndex = -1;
      if (typeof itemKey === 'object') {
        itemIndex = state.items.findIndex(
          item => 
            item.id === itemKey.id && 
            JSON.stringify(item.customDetails) === JSON.stringify(itemKey.customDetails)
        );
      } else {
        itemIndex = state.items.findIndex(item => item.id === itemKey && !item.isCustom);
      }
      
      if (itemIndex !== -1) {
        const item = state.items[itemIndex];
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.itemTotal;
        state.items.splice(itemIndex, 1);
      }
    },
    
    applyPromoCode(state, action) {
      const code = action.payload.trim().toUpperCase();
      if (code === 'BAKE10') {
        state.appliedPromo = 'BAKE10';
        state.discountPercent = 10;
      } else {
        state.appliedPromo = null;
        state.discountPercent = 0;
      }
    },
    
    removePromoCode(state) {
      state.appliedPromo = null;
      state.discountPercent = 0;
    },
    
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.appliedPromo = null;
      state.discountPercent = 0;
    }
  }
});

export const { addToCart, removeFromCart, deleteFromCart, applyPromoCode, removePromoCode, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
