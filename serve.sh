#!/bin/bash
# Serves the app on your Wi-Fi so the Fire tablet can open it.
# Usage:  ./serve.sh      then open the address it prints in Silk on the tablet. Ctrl+C to stop.
cd "$(dirname "$0")"
IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo localhost)"
echo ""
echo "  On the Fire tablet (same Wi-Fi), open:   http://$IP:8000"
echo "  Demo with sample progress:               http://$IP:8000/?demo=1"
echo "  Tests:                                   http://$IP:8000/tests/tests.html"
echo ""
python3 -m http.server 8000 --bind 0.0.0.0
