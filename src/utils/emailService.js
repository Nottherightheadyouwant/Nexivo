import emailjs from '@emailjs/browser';
import { SITE } from '../config/site';

/**
 * EmailJS settings come only from environment variables (set them in Vercel):
 *   VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID (brochure),
 *   VITE_EMAILJS_CONTACT_TEMPLATE_ID (contact form), VITE_EMAILJS_PUBLIC_KEY
 * Until they are set, no email is sent and the forms say so honestly.
 */
export const getEmailConfig = () => ({
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  contactTemplateId: import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
});

export const isEmailConfigured = () => {
  const c = getEmailConfig();
  return Boolean(c.serviceId && c.publicKey && c.templateId);
};

/**
 * Sends automated Brochure PDF email directly to client inbox via EmailJS (0 backend cost)
 */
export const sendBrochureEmail = async ({ name, email, phone, serviceInterest }) => {
  const config = getEmailConfig();
  const brochureUrl = `${SITE.url}${SITE.brochurePath}`;

  const templateParams = {
    to_name: name,
    to_email: email,
    reply_to: SITE.email,
    user_name: name,
    user_email: email,
    user_phone: phone || 'Not provided',
    service_interest: serviceInterest || 'General Services',
    brochure_url: brochureUrl,
    download_link: brochureUrl,
    agency_email: SITE.email,
    agency_phone: SITE.phoneDisplay,
    submission_date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };

  if (!config.serviceId || !config.publicKey || !config.templateId) {
    return { success: true, simulated: true };
  }

  try {
    const response = await emailjs.send(
      config.serviceId,
      config.templateId,
      templateParams,
      config.publicKey
    );
    return { success: true, simulated: false, response };
  } catch (error) {
    console.error('[EmailJS Zero-Backend] Error sending email:', error);
    return { success: false, error };
  }
};

/**
 * Sends the contact form enquiry by email (when EmailJS is configured)
 */
export const sendContactEmail = async ({ name, email, phone, service, message }) => {
  const config = getEmailConfig();

  const templateParams = {
    to_name: name,
    to_email: email,
    reply_to: email,
    user_name: name,
    user_email: email,
    user_phone: phone,
    service_interest: service,
    user_message: message,
    agency_email: SITE.email,
    submission_date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };

  const templateId = config.contactTemplateId || config.templateId;
  if (!config.serviceId || !config.publicKey || !templateId) {
    return { success: true, simulated: true };
  }

  try {
    const response = await emailjs.send(
      config.serviceId,
      templateId,
      templateParams,
      config.publicKey
    );
    return { success: true, simulated: false, response };
  } catch (error) {
    console.error('[EmailJS Zero-Backend] Error sending contact email:', error);
    return { success: false, error };
  }
};
