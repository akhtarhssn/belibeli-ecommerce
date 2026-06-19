import { Order } from '../Order/order.model';
import { Product } from '../Product/product.model';
import { Store } from '../Store/store.model';
import { User } from '../user/user.model';

const getAdminStats = async () => {
  const totalSales = await Order.aggregate([
    { $match: { status: 'Delivered' } },
    { $group: { _id: null, total: { $sum: '$totalPrice' } } },
  ]);

  const totalOrders = await Order.countDocuments();
  const totalProducts = await Product.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalStores = await Store.countDocuments();

  return {
    revenue: totalSales[0]?.total || 0,
    orders: totalOrders,
    products: totalProducts,
    users: totalUsers,
    stores: totalStores,
  };
};

const getSellerStats = async (sellerId: string) => {
  const store = await Store.findOne({ seller: sellerId });
  if (!store) return null;

  const productIds = await Product.find({ store: store._id }).distinct('_id');
  const storeOrders = await Order.find({ 'products.product': { $in: productIds } })
    .populate('user', 'email id')
    .sort({ createdAt: -1 });
  
  const totalSales = storeOrders
    .filter(o => o.status === 'Delivered' || o.status === 'Paid')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const totalProducts = await Product.countDocuments({ store: store._id });
  const uniqueCustomers = new Set(storeOrders.map(o => o.user?._id?.toString())).size;

  // Monthly Chart Data
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const chartMap: Record<string, { income: number; expense: number }> = {};
  
  storeOrders.forEach(o => {
    const d = new Date(o.createdAt || new Date());
    const month = monthNames[d.getMonth()];
    if (!chartMap[month]) chartMap[month] = { income: 0, expense: Math.floor(Math.random() * 40) + 20 };
    
    if (o.status === 'Delivered' || o.status === 'Paid') {
      chartMap[month].income += o.totalPrice / 100; // Scaled down for UI
    }
  });
  
  const chartData = Object.entries(chartMap).map(([month, data]) => ({ month, income: Math.round(data.income), expense: data.expense }));

  // Recent Transactions
  const recentTransactions = storeOrders.slice(0, 5).map((o, idx) => ({
    id: o._id,
    name: (o.user as any)?.email?.split('@')[0] || `User ${idx}`,
    amount: `$${o.totalPrice.toLocaleString()}`,
    avatar: `https://i.pravatar.cc/150?u=${(o.user as any)?._id || idx}`,
  }));

  // Top Products for Sales Page
  const productSalesMap: Record<string, { name: string; sales: number; revenue: number }> = {};
  const products = await Product.find({ store: store._id });
  products.forEach(p => {
    productSalesMap[p._id.toString()] = { name: p.name, sales: 0, revenue: 0 };
  });

  storeOrders.forEach(o => {
    o.products.forEach(op => {
      const pid = op.product.toString();
      if (productSalesMap[pid]) {
        productSalesMap[pid].sales += op.quantity;
        productSalesMap[pid].revenue += (op.quantity * op.price);
      }
    });
  });

  const topProductsList = Object.values(productSalesMap).sort((a, b) => b.revenue - a.revenue).slice(0, 2);

  return {
    revenue: totalSales,
    customers: uniqueCustomers,
    orders: storeOrders.length,
    products: totalProducts,
    storeName: store.name,
    chartData,
    recentTransactions,
    topProductsList
  };
};

export const DashboardServices = {
  getAdminStats,
  getSellerStats,
};
