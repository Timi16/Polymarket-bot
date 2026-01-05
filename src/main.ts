import { log } from './utils/logger';

async function main() {
  log.info('Starting Polymarket Groq Bot...');
  // TODO: wire up agents, services, and main loop
}

if (require.main === module) {
  main().catch((err) => {
    log.error('Fatal error', err);
    process.exit(1);
  });
}
