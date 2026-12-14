
import cds from '@sap/cds';

const allowedOrigins = new Set([
    'https://geoconnect-fwg9.onrender.com'
]);

cds.on('bootstrap', app => {
    app.use((req, res, next) => {
        const origin = req.headers.origin;

        if (origin && allowedOrigins.has(origin)) {
            res.setHeader('Access-Control-Allow-Origin', origin);
            res.setHeader('Vary', 'Origin');
            res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, POST, OPTIONS');
            res.setHeader('Access-Control-Expose-Headers', 'OData-Version');

            const requestedHeaders =
                req.headers['access-control-request-headers'];

            if (requestedHeaders) {
                res.setHeader(
                    'Access-Control-Allow-Headers',
                    requestedHeaders
                );
            }

            if (req.method === 'OPTIONS') {
                return res.status(204).end();
            }
        }

        next();
    });
});

export default cds.server;
