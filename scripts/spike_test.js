import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 10 },   // warm-up
    { duration: '30s', target: 200 }, // sudden spike
    { duration: '3m', target: 200 },  // hold
    { duration: '1m', target: 10 },   // drop
    { duration: '1m', target: 0 },    // end
  ],
};

export default function () {
  const res = http.get('https://www.demoblaze.com');

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
