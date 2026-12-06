import http from 'k6/http';
import { check, sleep } from 'k6';

const TARGET = __ENV.ASSET_URL;
const VUS = Number(__ENV.VUS || 100);
const HOLD = __ENV.HOLD || '1m';
const RAMP = __ENV.RAMP || '30s';

if (!TARGET) {
    throw new Error('ASSET_URL wajib diisi');
}

export const options = {
    stages: [
        { duration: RAMP, target: VUS },
        { duration: HOLD, target: VUS },
        { duration: '10s', target: 0 },
    ],
    thresholds: {
        http_req_failed: ['rate<0.05'],
        http_req_duration: ['p(95)<1000'],
    },
};

export default function () {
    // File tetap diunduh penuh, tetapi isinya tidak disimpan di memori k6
    const res = http.get(TARGET, { responseType: 'none' });
    check(res, { 'status 200': (r) => r.status === 200 });
    sleep(1);
}