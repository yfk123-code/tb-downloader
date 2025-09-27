const axios = require('axios');

exports.handler = async (event) => {
    try {
        if (event.httpMethod !== 'POST') {
            return { statusCode: 405, body: 'Method Not Allowed' };
        }

        const body = JSON.parse(event.body);
        const teraboxLink = body.link;

        if (!teraboxLink) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, error: 'Missing link parameter' })
            };
        }

        // 🔐 RAPIDAPI KEY FROM ENV VARIABLE
        const rapidApiKey = process.env.RAPIDAPI_KEY;

        if (!rapidApiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ success: false, error: 'API Key not configured' })
            };
        }

        const response = await axios.get(
            'https://terabox-direct-download.p.rapidapi.com/',
            {
                params: { link: teraboxLink },
                headers: {
                    'x-rapidapi-host': 'terabox-direct-download.p.rapidapi.com',
                    'x-rapidapi-key': rapidApiKey
                }
            }
        );

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                success: true,
                result: response.data
            })
        };

    } catch (error) {
        console.error('Fetch Error:', error.message);
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                error: error.response?.data?.error || error.message || 'Unknown error'
            })
        };
    }
};
