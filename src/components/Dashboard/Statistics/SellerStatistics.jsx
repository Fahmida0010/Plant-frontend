
import React, { useEffect, useState } from 'react';
import { FaUsers, FaShoppingCart, FaDollarSign } from 'react-icons/fa';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import LoadingSpinner from '../../Shared/LoadingSpinner';

const SellerStatistics = () => {
  const axiosSecure = useAxiosSecure();
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch statistics from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const customersRes = await axiosSecure.get('/users'); // all users
        const ordersRes = await axiosSecure.get('/orders');   // all orders

        const totalRevenue = ordersRes.data.reduce((sum, order) => sum + order.price, 0);

        setStats({
          totalCustomers: customersRes.data.length,
          totalOrders: ordersRes.data.length,
          totalRevenue,
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [axiosSecure]);

  if (loading) return <LoadingSpinner/>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Customer Statistics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4">
          <FaUsers className="text-4xl text-lime-500" />
          <div>
            <p className="text-gray-500 text-sm">Total customers</p>
            <p className="text-xl font-semibold">{stats.totalCustomers}</p>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4">
          <FaShoppingCart className="text-4xl text-lime-500" />
          <div>
            <p className="text-gray-500 text-sm">Total Orders</p>
            <p className="text-xl font-semibold">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 flex items-center gap-4">
          <FaDollarSign className="text-4xl text-lime-500" />
          <div>
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <p className="text-xl font-semibold">${stats.totalRevenue.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerStatistics;
