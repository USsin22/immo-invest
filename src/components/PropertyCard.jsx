import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { selectAnnualYield } from '../features/dashboard/dashboardSelectors';
import { useSelector } from 'react-redux';

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const annualYield = useSelector(state => selectAnnualYield(property));
  
  const getStatusColor = (status) => {
    const colors = {
      'Libre': 'bg-green-100 text-green-800',
      'Occupé': 'bg-blue-100 text-blue-800',
      'En travaux': 'bg-yellow-100 text-yellow-800',
      'À vendre': 'bg-purple-100 text-purple-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => navigate(`/proprietes/${property.id}`)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500">{property.type}</p>
          <h3 className="text-lg font-semibold text-gray-800 mt-1">
            {property.address}
          </h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
          {property.status}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Surface</p>
          <p className="font-medium">{property.surface} m²</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Loyer mensuel</p>
          <p className="font-medium">{property.monthly_rent.toLocaleString()} €</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Charges</p>
          <p className="font-medium">{property.charges.toLocaleString()} €</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Prix acquisition</p>
          <p className="font-medium">{property.acquisition_price.toLocaleString()} €</p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Rendement annuel</p>
            <p className={`text-lg font-bold ${annualYield >= 5 ? 'text-green-600' : 'text-orange-600'}`}>
              {annualYield.toFixed(2)}%
            </p>
          </div>
          {property.tenant_name && (
            <div className="text-right">
              <p className="text-sm text-gray-500">Locataire</p>
              <p className="font-medium truncate max-w-[120px]">{property.tenant_name}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;