import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { DollarSign, ClipboardList, ShoppingCart, Check } from 'lucide-react';
import { toggleStock, completeOrder } from '../store/productSlice';

function AdminDashboard() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const orders = useSelector((state) => state.products.orders);
  const stats = useSelector((state) => state.products.salesStats);

  return (
    <section className="admin-section">
      <div className="section-header">
        <h2>Atelier Administration Dashboard</h2>
        <p>Monitor real-time bakery analytics, incoming orders, and manage menu stock availability.</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon stat-icon-revenue">
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <h4>Total Revenue</h4>
            <span className="stat-value">${stats.revenue.toFixed(2)}</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon stat-icon-orders">
            <ClipboardList size={24} />
          </div>
          <div className="stat-info">
            <h4>Total Orders</h4>
            <span className="stat-value">{stats.ordersCount}</span>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon stat-icon-items">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-info">
            <h4>Items Sold</h4>
            <span className="stat-value">{stats.soldItemsCount}</span>
          </div>
        </div>
      </div>

      <div className="admin-layout-split">
        <div className="admin-panel-card">
          <h3>Live Orders Queue</h3>
          {orders.length > 0 ? (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id}</td>
                    <td>{order.customer}</td>
                    <td className="order-items">{order.items}</td>
                    <td className="order-total">${order.total.toFixed(2)}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      {order.status === 'pending' ? (
                        <button 
                          className="btn btn-secondary order-action"
                          onClick={() => dispatch(completeOrder(order.id))}
                        >
                          <Check size={12} />
                          Complete
                        </button>
                      ) : (
                        <span className="order-completed">Flipped</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty-state">No orders received yet.</p>
          )}
        </div>

        <div className="admin-panel-card">
          <h3>Menu Inventory Management</h3>
          <p className="inventory-description">
            Toggle active availability of products. Disabled items will appear "Sold Out" on the menu.
          </p>
          
          <div className="inventory-list">
            {products.map(item => (
              <div className="inventory-item" key={item.id}>
                <div>
                  <h4 className="inventory-name">{item.name}</h4>
                  <span className="inventory-category">Category: {item.category}</span>
                </div>
                <div className="inventory-status">
                  <span className={`stock-status ${item.inStock ? 'in-stock' : 'out-stock'}`}>
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={item.inStock} 
                      onChange={() => dispatch(toggleStock(item.id))}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
