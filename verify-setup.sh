#!/bin/bash

# Setup verification script for real estate monorepo

echo "🔍 Verifying Monorepo Setup..."
echo ""

# Check root files
echo "📁 Checking root files..."
[ -f "package.json" ] && echo "  ✅ package.json exists" || echo "  ❌ package.json missing"
[ -f "turbo.json" ] && echo "  ✅ turbo.json exists" || echo "  ❌ turbo.json missing"
[ -f ".gitignore" ] && echo "  ✅ .gitignore exists" || echo "  ❌ .gitignore missing"
[ -f ".env.example" ] && echo "  ✅ .env.example exists" || echo "  ❌ .env.example missing"
echo ""

# Check packages
echo "📦 Checking packages..."
[ -d "packages/ui" ] && echo "  ✅ UI package exists" || echo "  ❌ UI package missing"
[ -d "packages/database" ] && echo "  ✅ Database package exists" || echo "  ❌ Database package missing"
[ -d "packages/ai-agent" ] && echo "  ✅ AI Agent package exists" || echo "  ❌ AI Agent package missing"
echo ""

# Check database package
echo "🗄️  Checking database package..."
[ -f "packages/database/src/index.ts" ] && echo "  ✅ Database index.ts exists" || echo "  ❌ Database index.ts missing"
[ -f "packages/database/src/types.ts" ] && echo "  ✅ Database types.ts exists" || echo "  ❌ Database types.ts missing"
[ -f "packages/database/src/queries/index.ts" ] && echo "  ✅ Database queries exist" || echo "  ❌ Database queries missing"
[ -d "packages/database/node_modules" ] && echo "  ✅ Database dependencies installed" || echo "  ⚠️  Database dependencies not installed (run: cd packages/database && npm install --legacy-peer-deps)"
echo ""

# Check AI agent package
echo "🤖 Checking AI Agent package..."
[ -f "packages/ai-agent/.aider.conf.yml" ] && echo "  ✅ Aider config exists" || echo "  ❌ Aider config missing"
[ -f "packages/ai-agent/start-aider.sh" ] && echo "  ✅ Start script exists" || echo "  ❌ Start script missing"
[ -x "packages/ai-agent/start-aider.sh" ] && echo "  ✅ Start script is executable" || echo "  ⚠️  Start script not executable (run: chmod +x packages/ai-agent/start-aider.sh)"
command -v aider &> /dev/null && echo "  ✅ Aider is installed" || echo "  ⚠️  Aider not installed (run: pip install aider-chat)"
echo ""

# Check apps
echo "🌐 Checking apps..."
[ -d "apps/web" ] && echo "  ✅ Web app exists" || echo "  ❌ Web app missing"
[ -d "apps/admin" ] && echo "  ✅ Admin app exists" || echo "  ⚠️  Admin app missing (optional)"
echo ""

# Check dependencies
echo "📚 Checking root dependencies..."
[ -d "node_modules" ] && echo "  ✅ Root node_modules exists" || echo "  ⚠️  Root dependencies not installed (run: npm install)"
[ -d "node_modules/turbo" ] && echo "  ✅ Turborepo installed" || echo "  ⚠️  Turborepo not installed"
echo ""

echo "✨ Setup verification complete!"
echo ""
echo "📝 Next steps:"
echo "  1. Run 'npm install' in root if not done"
echo "  2. Copy .env.example to apps/web/.env.local and add your Supabase credentials"
echo "  3. Run 'npm run dev' to start development"
echo "  4. Run 'npm run ai-agent' to start the AI coding assistant"

