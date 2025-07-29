import { vehicleSchema } from '@/lib/api/db/schemas/vehicles.schema';
import { createVehicle } from './vehicle.model';

// Helper function to format dates for MySQL
export function formatDateForDB(date: Date | string): string {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0]; // Returns YYYY-MM-DD format
}

export async function createVehicleController(data: any) {
  // Create a copy of the data to avoid mutating the original
  const vehicleData = { ...data };
  
  // Format date fields
  const dateFields = [
    'date_of_purchase',
    'registration_end_date',
    'tax_paid_until',
    'commercial_permit_end_date',
    'fitness_expiry_date',
    'insurance_expiry_date',
    'puc_expiry_date'
  ];
  
  // Format each date field
  dateFields.forEach(field => {
    if (vehicleData[field]) {
      vehicleData[field] = formatDateForDB(vehicleData[field]);
    }
  });
  
  // Validate the input data
  const parsed = vehicleSchema.parse(vehicleData);
  
  // Create the vehicle using the model
  const vehicle = await createVehicle(parsed);
  
  if (!vehicle) {
    throw new Error('Failed to create vehicle');
  }
  
  return vehicle;
}
