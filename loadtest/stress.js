import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE = __ENV.BASE_URL || 'http://api:3000';
const VUS = Number(__ENV.VUS || 10);
const HOLD = __ENV.HOLD || '1m';
const RAMP = __ENV.RAMP || '30s';

export const options = {
    stages: [
        { duration: RAMP, target: VUS },
        { duration: HOLD, target: VUS },
        { duration: '10s', target: 0 },
    ],
    thresholds: {
        http_req_failed: ['rate<0.05'],
        http_req_duration: ['p(95)<1000'],
        'http_req_duration{name:GET /orders}': ['p(95)<1000'],
        'http_req_duration{name:POST /orders}': ['p(95)<1000'],
        'http_req_duration{name:PATCH /orders/:id}': ['p(95)<1000'],
    },
};

const JSON_HEADERS = { headers: { 'Content-Type': 'application/json' } };
const STATUSES = ['Sedang Disiapkan', 'Diantar', 'Selesai'];

export function setup() {
    const res = http.post(
        `${BASE}/orders`,
        JSON.stringify({ customerName: 'k6-seed', items: [{ name: 'Es Teh', qty: 1 }] }),
        JSON_HEADERS,
    );
    return { orderId: res.json('id') };
}

export default function (data) {
    const r = Math.random();

    if (r < 0.7) {
        // 70% baca daftar pesanan (dashboard restoran/driver)
        const res = http.get(`${BASE}/orders`, { tags: { name: 'GET /orders' } });
        check(res, { 'GET 200': (x) => x.status === 200 });
    } else if (r < 0.9) {
        // 20% pesanan baru
        const res = http.post(
        `${BASE}/orders`,
        JSON.stringify({ customerName: `vu-${__VU}`, items: [{ name: 'Nasi Goreng', qty: 1 }] }),
        { ...JSON_HEADERS, tags: { name: 'POST /orders' } },
        );
        check(res, { 'POST 201': (x) => x.status === 201 });
    } else {
        // 10% ubah status
        const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
        const res = http.patch(
        `${BASE}/orders/${data.orderId}`,
        JSON.stringify({ status }),
        { ...JSON_HEADERS, tags: { name: 'PATCH /orders/:id' } },
        );
        check(res, { 'PATCH 200': (x) => x.status === 200 });
    }

    sleep(1);
}