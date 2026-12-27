# Step: Check — measure the rendered page, fix, measure again

```bash
node .agent-design/bin/ad.mjs qa index.html        # or a dev-server URL
```
It writes `design/qa/report.md` and screenshots at 390, 768 and 1440px.

1. Fix every High. Then Medium. Re-run after editing: an old report does not count.
2. If you can view images, OPEN the screenshots and look for what the audit cannot measure:
   - Is there one clear focal point, or is everything the same size?
   - Large empty areas or crowding that look accidental?
   - Does it look like the chosen direction, or did it drift into a generic template?
   - Does the signature element actually read at 390px?
   Fix what you see.
3. If the browser cannot run, record why with `ad next --skip "reason"` and tell the user the page is visually unverified.
