# ITT440 Performance Testing Assignment - Demoblaze

## Overview
Performance testing of the Demoblaze e-commerce demo website using k6 load testing tool on Kali Linux.

## Hypothesis
"The application will support up to 100 concurrent users without any noticeable performance decline."

## Testing Methodology
- **Load Test**: 50 VUs for 10 minutes
- **Stress Test**: Gradual increase from 20 to 200 VUs
- **Spike Test**: Sudden surge from 10 to 200 VUs

## Tools Used
- **Load Testing Tool**: k6
- **Operating System**: Kali Linux
- **Target Application**: https://www.demoblaze.com

## Results Summary
| Test | Avg Response (ms) | p95 (ms) | Throughput (req/s) | Error Rate |
|------|-------------------|----------|---------------------|------------|
| Load | 35.70 | 215.12 | 48.12 | 0% |
| Stress | 30.39 | 54.35 | 114.45 | 0% |
| Spike | 31.01 | 63.31 | 87.41 | 0% |

## Conclusion
Demoblaze exceeded expectations, handling up to 200 concurrent users without performance degradation.

## Repository Structure