export const selectDashboardStats = (state) => {
  const properties = state.properties.items;
  
  const totalMonthlyRevenue = properties.reduce((sum, property) => {
    return sum + (property.monthly_rent || 0);
  }, 0);

  const totalAnnualRevenue = totalMonthlyRevenue * 12;

  const totalAcquisitionCost = properties.reduce((sum, property) => {
    return sum + (property.acquisition_price || 0);
  }, 0);

  const averageNetProfitability = properties.length > 0 
    ? properties.reduce((sum, property) => {
        const annualRent = (property.monthly_rent || 0) * 12;
        const acquisitionPrice = property.acquisition_price || 1;
        const netProfitability = (annualRent / acquisitionPrice) * 100;
        return sum + netProfitability;
      }, 0) / properties.length
    : 0;

  const occupiedProperties = properties.filter(p => p.status === 'Occupé').length;
  const occupancyRate = properties.length > 0 
    ? (occupiedProperties / properties.length) * 100 
    : 0;

  return {
    totalProperties: properties.length,
    totalMonthlyRevenue,
    totalAnnualRevenue,
    averageNetProfitability,
    occupancyRate,
    occupiedProperties,
  };
};

export const selectAnnualYield = (property) => {
  if (!property || !property.acquisition_price || property.acquisition_price === 0) {
    return 0;
  }
  const annualRent = (property.monthly_rent || 0) * 12;
  return (annualRent / property.acquisition_price) * 100;
};

export const selectPropertyTypeDistribution = (state) => {
  const properties = state.properties.items;
  const distribution = {};
  
  properties.forEach(property => {
    const type = property.type || 'Non spécifié';
    distribution[type] = (distribution[type] || 0) + 1;
  });
  
  return Object.entries(distribution).map(([type, count]) => ({
    type,
    count,
    percentage: (count / properties.length) * 100,
  }));
};