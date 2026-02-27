import os from "os";
import fs from "fs";

function getLANIP() {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name] || []) {
            if (net.family === "IPv4" && !net.internal) return net.address;
        }
    }
    return null;
}

const ip = getLANIP();
if (!ip) {
    console.error("Impossible de détecter une IP LAN.");
    process.exit(1);
}

const content = `EXPO_PUBLIC_API_URL=http://${ip}:3000\n`;
fs.writeFileSync(".env", content, "utf8");
console.log(".env écrit:", content.trim());