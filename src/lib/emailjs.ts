import emailjs from '@emailjs/browser';

emailjs.init({
  publicKey: "v4c3QADI5DMjlFyHn",
});

export const sendEmail = async (templateParams: any) => {
  try {
    const response = await emailjs.send(
      'service_k9iwj5h', // service ID
      'template_qy0kdqx', // template ID
      templateParams,
      'v4c3QADI5DMjlFyHn' // public key
    );
    return response;
  } catch (error) {
    console.error('Email send failed:', error);
    throw error;
  }
};