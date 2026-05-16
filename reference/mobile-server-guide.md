# View your prototype on your phone

The dev server must be started with `--host` (or `--host 0.0.0.0`) so other devices on the same Wi-Fi can reach it.

## Vite (default)
```bash
npm run dev -- --host --port <PORT>
```

## Next.js
```bash
npm run dev -- -H 0.0.0.0 -p <PORT>
```

## Find your LAN IP
- macOS / Linux: `ipconfig getifaddr en0` (or `hostname -I`)
- Windows: `ipconfig` → look for IPv4 under your Wi-Fi adapter

## On your phone
1. Connect to the **same Wi-Fi** as your laptop.
2. Open Safari / Chrome.
3. Go to `http://<LAN_IP>:<PORT>` — example: `http://192.168.1.42:9100`
4. Bookmark it. Hot reload works — every save triggers a refresh on the phone.

## If it doesn't load
- Firewall is blocking the port → allow inbound on `<PORT>` for Node
- Wrong network → check both devices are on the same SSID (not a guest network)
- Corporate Wi-Fi often blocks peer-to-peer → use a phone hotspot instead
