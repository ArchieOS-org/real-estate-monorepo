#!/bin/bash

# Aider startup script for the real estate monorepo
# Sets up environment and starts aider with proper configuration

# Set Anthropic API key (set this in your environment or .env file)
export ANTHROPIC_API_KEY="${ANTHROPIC_API_KEY:-your-anthropic-api-key}"

# Get the root directory of the monorepo
MONOREPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
WEB_APP_DIR="$MONOREPO_ROOT/apps/web"

echo "🚀 Starting Aider AI Coding Agent..."
echo "📁 Monorepo root: $MONOREPO_ROOT"
echo "🌐 Web app directory: $WEB_APP_DIR"
echo ""

# Check if aider is installed
if ! command -v aider &> /dev/null; then
    echo "❌ Aider is not installed. Installing now..."
    pip install aider-chat
fi

# Start aider with the web app directory
cd "$WEB_APP_DIR" || exit 1

# Check if context file exists
CONTEXT_FILE="$MONOREPO_ROOT/AIDER_CONTEXT.md"
if [ -f "$CONTEXT_FILE" ]; then
    echo "📚 Project context file found: AIDER_CONTEXT.md"
    echo "   This file will be automatically included in Aider's context."
    echo ""
fi

# Start aider - it will automatically include .md files from the repo
# The context file will be loaded because it matches the include pattern in .aider.conf.yml
aider \
    --yes-always \
    --model claude-sonnet-3.5 \
    --auto-commits \
    --watch-files \
    --config "$MONOREPO_ROOT/packages/ai-agent/.aider.conf.yml" \
    .

