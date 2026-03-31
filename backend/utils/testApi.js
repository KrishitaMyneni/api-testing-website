const axios = require('axios');

/**
 * Dynamically sends a GET or POST request to measure the API performance.
 * 
 * @param {string} url - API Endpoint
 * @param {string} method - 'GET', 'POST', etc.
 * @param {Object} headers - Optional headers
 * @param {Object} body - Request payload (if applicable)
 * @returns {Promise<{responseData: any, statusCode: number, responseTime: number}>}
 */
const testApi = async (url, method = 'GET', headers = {}, body = null) => {
  const startTime = Date.now();
  let statusCode = 500;
  let responseData = null;

  try {
    const axiosConfig = {
      method: method.toLowerCase(),
      url: url,
      headers: headers || {},
      data: body,
      timeout: 15000, 
      validateStatus: () => true, // resolve promise even on 4xx/5xx status codes
    };

    const response = await axios(axiosConfig);
    statusCode = response.status;
    responseData = response.data;
  } catch (error) {
    responseData = {
      error: 'API request failed',
      message: error.message,
    };
    // Determine status code if it's a timeout or network error
    if (error.code === 'ECONNABORTED') {
      statusCode = 408; // Request Timeout
    } else {
      statusCode = 500;
    }
  }

  const endTime = Date.now();
  const responseTime = endTime - startTime;

  return {
    responseData,
    statusCode,
    responseTime,
  };
};

module.exports = { testApi };
