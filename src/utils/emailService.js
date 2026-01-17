import emailjs from '@emailjs/browser';

// These should be replaced with actual keys from EmailJS dashboard
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_default";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_login_notification";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

export const sendLoginEmail = async (userEmail, userName) => {
    try {
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            message: `Hello ${userName}, you have successfully logged into RockFlow AI. If this wasn't you, please secure your account immediately.`,
            login_time: new Date().toLocaleString(),
        };

        const response = await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            templateParams,
            PUBLIC_KEY
        );

        console.log('Email sent successfully!', response.status, response.text);
        return { success: true, response };
    } catch (error) {
        console.error('Failed to send email:', error);
        return { success: false, error };
    }
};
