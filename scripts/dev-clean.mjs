#!/usr/bin/env node
/**
 * Libera a porta 3000 e inicia o servidor de desenvolvimento.
 * Evita "port is busy" e garante localhost:3000.
 */
import { spawn } from "child_process";
import kill from "kill-port";

const PORT = parseInt(process.env.PORT || "3000", 10);

async function main() {
  try {
    await kill(PORT, "tcp");
    console.log(`Porta ${PORT} liberada.`);
  } catch {
    // Port já estava livre
  }
  const proc = spawn("pnpm", ["run", "dev"], {
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: "development" },
    windowsHide: true,
  });
  proc.on("error", (err) => {
    console.error("Erro ao iniciar servidor:", err.message);
    process.exit(1);
  });
}

main();
