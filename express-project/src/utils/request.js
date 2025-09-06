const axios = require('axios');

async function request(options) {
    try {
        const response = await axios(options);
        return response.data;
    } catch (error) {
        throw error;
    }
}

module.exports = request;