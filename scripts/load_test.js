
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 50,          // 50 concurrent users
  duration: '10m',  // run for 10 minutes
};

export default function () {
  const res = http.get('https://www.demoblaze.com');

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
