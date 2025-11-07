const axios = require('axios');

const sendSMS = async (mobile, message) => {
    try {
        // Only send actual SMS in production, not in development
        if (process.env.NODE_ENV === 'development') {
            console.log(`SMS to ${mobile}: ${message}`);
            return { success: true, message: 'SMS would be sent in production' };
        }

        const response = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
            authorization: process.env.FAST2SMS_API_KEY,
            variables_values: message,
            route: 'otp',
            numbers: mobile,
        }, {
            headers: {
                'authorization': process.env.FAST2SMS_API_KEY,
                'Content-Type': 'application/json'
            }
        });

        console.log('Fast2SMS API Response:', JSON.stringify(response.data, null, 2));

        if (response.data.return === true) {
            console.log(`SMS sent successfully to ${mobile}`);
            console.log(`Message ID: ${response.data.message_id}`);
            console.log(`Current Balance: ${response.data.wallet}`);
            return { success: true, response: response.data };
        } else {
            console.error('Failed to send SMS:', response.data.message);
            return { success: false, error: response.data.message, response: response.data };
        }
    } catch (error) {
        console.error('Error sending SMS:', error.message);
        if (error.response) {
            console.error('API Error Response:', JSON.stringify(error.response.data, null, 2));
            return { success: false, error: error.message, response: error.response.data };
        }
        return { success: false, error: error.message };
    }
};

module.exports = sendSMS;