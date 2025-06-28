import { config } from "../../../components/config";
import { IBookingRequest } from "../../../src/types/web/booking.types";

/**
 * Formats booking data into a WhatsApp message
 */
const formatBookingMessage = (data: IBookingRequest): string => {
  console.log('before formatBookingMessage', data);

  return [
    'New Taxi Booking Request',
    '',
    `  Pickup: ${data.pickup_address || ''}`,
    `  Dropoff: ${data.dropoff_address || ''}`,
    `  Date & Time: ${data.booking_time}`,
    `  Vehicle Type: ${data.vehicle_type || 'Standard'}`,
    `  Estimated Price: ${data.price ? '₹' + Number(data.price).toFixed(2) : 'To be calculated'}`,
    '',
    'Please confirm the booking at your earliest convenience'
  ].join('\n');
};

/**
 * Generates a WhatsApp deep link with the pre-filled message
 */
const generateWhatsAppLink = (message: string): string => {
  // Format phone number (remove any non-digit characters and add country code if needed)
  const formattedNumber = config.WHATSAPP_BUSINESS_NUMBER.replace(/\D/g, '');
  // URL encode the message
  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
};

export const whatsappService = {
  /**
   * Sends a booking request via WhatsApp
   * @param bookingData The booking information
   * @param whatsappNumber The business WhatsApp number (with country code, e.g., '911234567890' for India)
   * @returns void - Opens WhatsApp with the pre-filled message
   */
  sendBookingRequest: (bookingData: IBookingRequest): void => {
    try {
      // Format the booking data into a message
      const message = formatBookingMessage(bookingData);

      console.log('whatsapp message', message);

      // Generate the WhatsApp deep link
      const whatsappLink = generateWhatsAppLink(message);
      console.log('whatsappLink', whatsappLink);

      // Open WhatsApp in a new tab
      window.open(whatsappLink, '_blank');

    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      throw error;
    }
  },
};
