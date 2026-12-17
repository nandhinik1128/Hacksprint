# Test cases
Automated: `npm test` (server/api.test.js, 10 tests, all passing at time of writing). Manual UI checks were run with a headless browser for the rows marked UI.
| # | Area | Case | Type | Expected | How |
|---|---|---|---|---|---|
| 1 | Login | Valid credentials | + | Token issued | Auto |
| 2 | Login | Wrong password / unknown user | − | 401 | Auto |
| 3 | Auth | Missing or tampered token | − | 401 | Auto |
| 4 | Permissions | Parent adds score / reads other child | − | Rejected, only own child returned | Auto |
| 5 | Permissions | Mentor/Student request state | − | No health data; student sees no children | Auto |
| 6 | Progress | Teacher adds valid score | + | Saved | Auto + UI |
| 7 | Progress | Score 150, 'x', unknown subject | − | Rejected | Auto |
| 8 | Migrant | Transfer school | + | New school set, old school kept in history | Auto |
| 9 | Migrant | Student attempts transfer | − | Rejected | Auto |
| 10 | Support | Anonymous request | + | Staff see no identity; student cannot list requests | Auto |
| 11 | Support | Bad category, short text, bad ref, student changes status | − | Rejected | Auto |
| 12 | Support | Status lookup by reference | + / − | Status returned / 404 | Auto |
| 13 | Offline sync | Same op sent twice | − | Applied once | Auto |
| 14 | Offline entry | Go offline, add score, go online | + | Shows 1 pending, then synced; server has the value | UI |
| 15 | Language | Switch to Tamil | + | Tamil text shown | UI |
| 16 | Mentor matching | Search by subject/language/day/style | + | Ranked list with % | UI |
| 17 | Session login | Reload page | + | Still signed in | UI |
| 18 | Offline resources | Open non-downloaded resource while offline | − | Blocked with message | Manual (not automated) |
| 19 | Resource upload / activity registration | Works in UI | + | Local only | Manual (not automated) |
**Not tested:** real-device offline install, screen reader use, load testing.
