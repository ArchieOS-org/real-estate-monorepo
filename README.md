# 🏠 Real Estate Monorepo

A modern monorepo setup for a real estate website using Next.js, Turborepo, Supabase, and Aider AI coding agent.

## 📁 Project Structure

```
real-estate-monorepo/
├── apps/
│   ├── web/              # Next.js frontend (Fasthome)
│   └── admin/            # Future admin panel
├── packages/
│   ├── ui/               # Shared UI components
│   ├── database/         # Supabase client & queries
│   └── ai-agent/         # Aider AI coding agent config
├── package.json          # Root workspace config
├── turbo.json            # Turborepo configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+ (for Aider)
- Git

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install database package dependencies:**
   ```bash
   cd packages/database
   npm install --legacy-peer-deps
   cd ../..
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example apps/web/.env.local
   # Edit apps/web/.env.local with your Supabase credentials
   ```

4. **Install Aider (if not already installed):**
   ```bash
   pip install aider-chat
   ```

## 🛠️ Development

### Run all apps in development mode:
```bash
npm run dev
```

### Run specific app:
```bash
cd apps/web
npm run dev
```

### Start AI Coding Agent (Aider):
```bash
npm run ai-agent
```

Or manually:
```bash
cd packages/ai-agent
./start-aider.sh
```

## 🤖 Using Aider AI Agent

Aider is configured to help you edit your codebase conversationally. It has **full context** about the project through `AIDER_CONTEXT.md` which includes:
- Project overview and architecture
- Code patterns and conventions
- Template pages for listings
- Component structure guidelines
- Database schema reference
- Common task examples

### Features:

- ✅ Understands your entire codebase context
- ✅ Knows project patterns and templates
- ✅ Process images and recreate UI layouts
- ✅ Make code changes based on natural language
- ✅ Auto-commit changes with descriptive messages
- ✅ Watch files and reload automatically

### Example Usage:

```bash
# Start Aider
npm run ai-agent

# Then in the Aider chat:
> Create a new "luxury-homes" listing page similar to for-sale.tsx but filter by price > 500000
> Add a new filter option for building age to the Filter component
> Create a commercial-properties page using the same template as for-rental.tsx
> Update the HouseCard component to show a "new" badge for listings less than 7 days old
> Take this screenshot and recreate this layout in the homepage
```

### Using Images:

You can drag and drop images directly into the Aider chat, and it will:
1. Analyze the image
2. Understand your component structure (from context)
3. Generate matching code following your patterns
4. Place images in the correct public/ folder
5. Update imports and routing

### Context File:

The `AIDER_CONTEXT.md` file at the root provides Aider with:
- Project structure and conventions
- Template pages to copy from (`for-sale.tsx`, `for-rental.tsx`, etc.)
- Component patterns and styling guidelines
- Database schema and query patterns
- Code examples and best practices

This ensures Aider understands your project and can create consistent, high-quality code.

## 📦 Packages

### `@monorepo/ui`
Shared UI components using React and styled-components.

### `@monorepo/database`
Supabase client and database query functions.

### `@monorepo/ai-agent`
Aider configuration and startup scripts for AI-assisted coding.

## 🏗️ Build

```bash
npm run build
```

## 🧹 Clean

```bash
npm run clean
```

## 🧪 Lint

```bash
npm run lint
```

## 🚢 Deployment

### Deploy to Vercel:

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from root (Turborepo support)
vercel
```

Add environment variables in the Vercel dashboard.

## 🔑 API Keys

The Anthropic API key is configured in `packages/ai-agent/start-aider.sh`. 

To use other models (OpenAI, Gemini), set the corresponding environment variables in `.env.local`.

## 📝 License

Private project

## 🤝 Contributing

This is a private monorepo. For questions or issues, contact the repository owner.

