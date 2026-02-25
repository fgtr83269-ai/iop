import React, { useState, useEffect } from 'react'
import { getAllOrders, getProducts, updateOrder, getSettings } from '../services/supabase'
import './Dashboard.css'

function Dashboard() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [stats, setStats] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredOrders, setFilteredOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [ordersData, productsData, settingsData] = await Promise.all([
          getAllOrders(),
          getProducts(),
          getSettings()
        ])

        setOrders(ordersData)
        setProducts(productsData)
        setFilteredOrders(ordersData)

        // Calculate stats
        setStats({
          totalOrders: ordersData.length,
          totalProducts: productsData.length,
          newOrders: ordersData.filter(o => o.status === 'new').length,
          reviewingOrders: ordersData.filter(o => o.status === 'reviewing').length,
          completedOrders: ordersData.filter(o => o.status === 'completed').length,
          canceledOrders: ordersData.filter(o => o.status === 'canceled').length,
        })
      } catch (error) {
        console.error('Error loading dashboard:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  useEffect(() => {
    const filtered = orders.filter(order => {
      const searchLower = searchTerm.toLowerCase()
      return (
        order.id?.toLowerCase().includes(searchLower) ||
        order.user_id?.toLowerCase().includes(searchLower)
      )
    })
    setFilteredOrders(filtered)
  }, [searchTerm, orders])

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrder(orderId, { status: newStatus })
      setOrders(orders.map(o => 
        o.id === orderId ? { ...o, status: newStatus } : o
      ))
    } catch (error) {
      console.error('Error updating order:', error)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      'new': '#5b9fd8',
      'reviewing': '#f0ad4e',
      'completed': '#5cb85c',
      'canceled': '#d9534f'
    }
    return colors[status] || '#999'
  }

  const getStatusText = (status) => {
    const texts = {
      'new': 'جديد',
      'reviewing': 'قيد المراجعة',
      'completed': 'مكتمل',
      'canceled': 'ملغي'
    }
    return texts[status] || status
  }

  if (loading) {
    return <div className="dashboard">جاري التحميل...</div>
  }

  return (
    <div className="dashboard">
      <div className="container">
        <h1>لوحة التحكم</h1>

        {/* Statistics */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.totalOrders}</div>
            <div className="stat-label">إجمالي الطلبات</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalProducts}</div>
            <div className="stat-label">المنتجات</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.newOrders}</div>
            <div className="stat-label">طلبات جديدة</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.completedOrders}</div>
            <div className="stat-label">طلبات مكتملة</div>
          </div>
        </div>

        {/* Orders by Status */}
        <div className="status-breakdown">
          <h2>توزيع الطلبات</h2>
          <div className="status-grid">
            <div className="status-item">
              <span className="status-badge" style={{ backgroundColor: '#5b9fd8' }}></span>
              <span>جديد: {stats.newOrders}</span>
            </div>
            <div className="status-item">
              <span className="status-badge" style={{ backgroundColor: '#f0ad4e' }}></span>
              <span>قيد المراجعة: {stats.reviewingOrders}</span>
            </div>
            <div className="status-item">
              <span className="status-badge" style={{ backgroundColor: '#5cb85c' }}></span>
              <span>مكتمل: {stats.completedOrders}</span>
            </div>
            <div className="status-item">
              <span className="status-badge" style={{ backgroundColor: '#d9534f' }}></span>
              <span>ملغي: {stats.canceledOrders}</span>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="orders-section">
          <h2>الطلبات</h2>
          
          <div className="search-box">
            <input
              type="text"
              placeholder="ابحث برقم الطلب أو معرف المستخدم..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="orders-table">
            <table>
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>المستخدم</th>
                  <th>الإجمالي</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id}>
                    <td className="order-id">{order.id.substring(0, 8)}</td>
                    <td>{order.user_id.substring(0, 8)}</td>
                    <td>{order.total} ر.س</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ color: getStatusColor(order.status) }}
                      >
                        <option value="new">جديد</option>
                        <option value="reviewing">قيد المراجعة</option>
                        <option value="completed">مكتمل</option>
                        <option value="canceled">ملغي</option>
                      </select>
                    </td>
                    <td>
                      <button className="btn-view">عرض</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
