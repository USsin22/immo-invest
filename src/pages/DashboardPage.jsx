import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProperties } from '../features/properties/propertiesSlice';
import { 
  selectDashboardStats, 
  selectPropertyTypeDistribution 
} from '../features/dashboard/dashboardSelectors';
import DashboardCardSkeleton from '../components/DashboardCardSkeleton';
import PropertyDistributionChart from '../components/Charts/PropertyDistributionChart';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { status } = useSelector(state => state.properties);
  const stats = useSelector(selectDashboardStats);
  const typeDistribution = useSelector(selectPropertyTypeDistribution);

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  if (status === 'loading') {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <DashboardCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  const dashboardCards = [
    {
      title: 'Total des biens',
      value: stats.totalProperties,
      icon: '🏠',
      description: 'Biens immobiliers',
      color: 'bg-blue-500',
    },
    {
      title: 'Revenu mensuel',
      value: `${stats.totalMonthlyRevenue.toLocaleString()} €`,
      icon: '💰',
      description: 'Loyers totaux par mois',
      color: 'bg-green-500',
    },
    {
      title: 'Taux d\'occupation',
      value: `${stats.occupancyRate.toFixed(1)}%`,
      icon: '📈',
      description: `${stats.occupiedProperties}/${stats.totalProperties} biens occupés`,
      color: 'bg-purple-500',
    },
    {
      title: 'Rentabilité moyenne',
      value: `${stats.averageNetProfitability.toFixed(2)}%`,
      icon: '📊',
      description: 'Rendement annuel moyen',
      color: 'bg-orange-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6"
    >
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Tableau de bord</h1>
      <p className="text-gray-600 mb-6">
        Vue d'ensemble de votre portefeuille immobilier
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {dashboardCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">{card.title}</h3>
              <span className="text-2xl">{card.icon}</span>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-gray-800">{card.value}</p>
              <p className="text-sm text-gray-500">{card.description}</p>
            </div>
            <div className={`mt-4 h-1 w-full ${card.color} rounded-full`}></div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PropertyDistributionChart data={typeDistribution} />
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Détails financiers
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Revenu annuel total</span>
              <span className="text-xl font-bold text-green-600">
                {stats.totalAnnualRevenue.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Revenu mensuel total</span>
              <span className="text-lg font-semibold text-blue-600">
                {stats.totalMonthlyRevenue.toLocaleString()} €
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600">Biens disponibles</span>
              <span className="text-lg font-semibold">
                {stats.totalProperties - stats.occupiedProperties} biens
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;