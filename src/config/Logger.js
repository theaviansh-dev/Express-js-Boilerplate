import fs from 'node:fs';
import path from 'node:path';
const LOG_DIR = path.resolve('./src/logs');
if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
}
const streams = new Map();
function getStream(type) {
    if (!streams.has(type)) {
        const filePath = path.join(LOG_DIR, `${type}.log`);
        const stream = fs.createWriteStream(filePath, { flags: 'a', encoding: 'utf8' });
        streams.set(type, stream);
    }
    return streams.get(type);
}

function getClientIp(req) {
    return (req.ip);
}

function getRouteInfo(req) {
    const method = req.method || 'UNKNOWN_METHOD';
    const route = req.originalUrl || req.url || 'UNKNOWN_ROUTE';
    return `${method} ${route}`;
}

function logger(req, type = 'info', message = '', data = '') {
    const routeInfo = getRouteInfo(req);
    const ip = getClientIp(req);
    const dateTime = new Date().toISOString().replace('T', ' ').split('.')[0];
    const logLine = `[${routeInfo}] [${ip}]: [${dateTime}] - [${message}]: ${data ? JSON.stringify(data) : ''}\n`;
    const stream = getStream(type);
    stream.write(logLine);
    return logLine;
}

export default logger;