import fs from 'fs';
import path from 'path';

// Create .env file for development
const envContent = `# Database Configuration (SQLite for development)
DATABASE_URL=file:./dev.db

# Replit Auth Configuration (development placeholders)
REPL_ID=dev-repl-id
REPLIT_DOMAINS=localhost:5000,127.0.0.1:5000
SESSION_SECRET=dev-session-secret-change-in-production
ISSUER_URL=https://replit.com/oidc

# Development Environment
NODE_ENV=development
PORT=5000
`;

try {
  // Check if .env already exists
  if (!fs.existsSync('.env')) {
    fs.writeFileSync('.env', envContent);
    console.log('✅ Created .env file for development');
  } else {
    console.log('ℹ️  .env file already exists');
  }

  console.log('🚀 Development setup complete!');
  console.log('');
  console.log('Next steps:');
  console.log('1. Set up a PostgreSQL database and update DATABASE_URL in .env');
  console.log('2. Run: npm run db:push');
  console.log('3. Run: npm run db:seed (optional - adds sample data)');
  console.log('4. Run: npm run dev');
  console.log('');
  console.log('For detailed setup instructions, see SETUP.md');

} catch (error) {
  console.error('❌ Setup failed:', error);
  process.exit(1);
}

