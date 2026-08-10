import { Vehicle } from '../types';

export const WHATSAPP_NUMBER_DISPLAY = '09042803455';
export const WHATSAPP_NUMBER_INTL = '2349042803455';

export function getGeneralWhatsAppLink(customText?: string): string {
  const defaultText = customText || 'Hello Y.Y Motors Nig. Ltd, I would like to inquire about available vehicles and your dealership services in Kaduna.';
  const encodedText = encodeURIComponent(defaultText);
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodedText}`;
}

export function getVehicleWhatsAppLink(vehicle: Vehicle): string {
  const vehicleTitle = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const condition = vehicle.condition;
  
  const text = `Hello Y.Y Motors Nig. Ltd, I’m interested in this vehicle (${vehicleTitle} - ${condition}). Please provide more information about its availability and details.`;
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
}

export function getPhoneCallLink(): string {
  return `tel:${WHATSAPP_NUMBER_DISPLAY}`;
}
