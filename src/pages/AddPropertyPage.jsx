import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProperty } from '../features/properties/propertiesSlice';

const AddPropertyPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const propertyData = {
      ...data,
      monthly_rent: parseFloat(data.monthly_rent),
      charges: parseFloat(data.charges),
      acquisition_price: parseFloat(data.acquisition_price),
      surface: parseFloat(data.surface),
    };
    
    try {
      await dispatch(addProperty(propertyData)).unwrap();
      navigate('/proprietes');
    } catch (error) {
      console.error('Failed to add property:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="p-6 max-w-4xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Ajouter un nouveau bien</h1>
        <p className="text-gray-600 mt-2">
          Remplissez les informations du bien immobilier
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse *
            </label>
            <input
              type="text"
              {...register('address', { required: 'L\'adresse est requise' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="123 Rue de l'Immobilier, 75000 Paris"
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
            )}
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de bien *
            </label>
            <select
              {...register('type', { required: 'Le type est requis' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Sélectionnez un type</option>
              <option value="Appartement">Appartement</option>
              <option value="Maison">Maison</option>
              <option value="Studio">Studio</option>
              <option value="Villa">Villa</option>
              <option value="Bureau">Bureau</option>
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut *
            </label>
            <select
              {...register('status', { required: 'Le statut est requis' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Sélectionnez un statut</option>
              <option value="Libre">Libre</option>
              <option value="Occupé">Occupé</option>
              <option value="En travaux">En travaux</option>
              <option value="À vendre">À vendre</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
            )}
          </div>

          {/* Surface */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Surface (m²) *
            </label>
            <input
              type="number"
              step="0.01"
              {...register('surface', { 
                required: 'La surface est requise',
                min: { value: 1, message: 'La surface doit être positive' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.surface && (
              <p className="mt-1 text-sm text-red-600">{errors.surface.message}</p>
            )}
          </div>

          {/* Monthly Rent */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loyer mensuel (€) *
            </label>
            <input
              type="number"
              step="0.01"
              {...register('monthly_rent', { 
                required: 'Le loyer est requis',
                min: { value: 0, message: 'Le loyer ne peut pas être négatif' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.monthly_rent && (
              <p className="mt-1 text-sm text-red-600">{errors.monthly_rent.message}</p>
            )}
          </div>

          {/* Charges */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Charges (€)
            </label>
            <input
              type="number"
              step="0.01"
              {...register('charges', { 
                min: { value: 0, message: 'Les charges ne peuvent pas être négatives' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.charges && (
              <p className="mt-1 text-sm text-red-600">{errors.charges.message}</p>
            )}
          </div>

          {/* Acquisition Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prix d'acquisition (€) *
            </label>
            <input
              type="number"
              step="0.01"
              {...register('acquisition_price', { 
                required: 'Le prix d\'acquisition est requis',
                min: { value: 1, message: 'Le prix doit être positif' }
              })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {errors.acquisition_price && (
              <p className="mt-1 text-sm text-red-600">{errors.acquisition_price.message}</p>
            )}
          </div>

          {/* Tenant Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du locataire
            </label>
            <input
              type="text"
              {...register('tenant_name')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Lease Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de début de bail
            </label>
            <input
              type="date"
              {...register('lease_start_date')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/proprietes')}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Ajouter le bien
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AddPropertyPage;