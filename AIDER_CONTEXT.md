# Real Estate Website - Aider AI Coding Agent Context

## Project Overview
This is a **real estate listing website** called "Fasthome" built with:
- **Next.js 12** (Pages Router) - Main website
- **Next.js 16** (App Router) - AI Chatbot (`apps/ai-chatbot`)
- **TypeScript**
- **styled-components** for styling
- **Supabase** for database and authentication
- **Turborepo** monorepo structure

## Current Project Status

### ✅ Supabase Setup (Complete)
- **Project URL**: `https://kukmshbkzlskyuacgzbo.supabase.co`
- **Database**: `houses` table created with full schema
- **RLS Policies**: Enabled with proper security policies
  - Public can view houses (SELECT)
  - Users can insert houses (INSERT)
  - Users can update/delete own houses (UPDATE/DELETE)
- **Environment Variables**: 
  - ✅ Local: Configured in `apps/web/.env.local`
  - ✅ Production: Configured in Vercel (Production environment)
- **Migrations**: Applied and verified
  - `create_houses_table` - Schema creation
  - `setup_rls_policies` - Security policies

### ✅ Validation System (Complete)
- **Type Guards**: Runtime type checking utilities (`app/utils/typeGuards.ts`)
- **Data Transformers**: Safe data transformation (`app/utils/dataTransformers.ts`)
- **House Validation**: Centralized validation layer (`app/utils/validateHouseData.ts`)
- **Router Helpers**: Safe Next.js router access (`app/utils/routerHelpers.ts`)
- **Build-Time Validation**: Image domain checker (`scripts/validate-image-domains.js`)
- **All Pages Updated**: All listing pages use validation layer

### ✅ Deployment (Configured)
- **Vercel Project**: `real-estate-website-ai-experiment`
- **Environment Variables**: Configured for Production
- **Build Scripts**: Image validation runs before build (`prebuild` hook)

### ✅ Chatbot Integration (Active)
- **Location**: `apps/ai-chatbot`
- **Framework**: Next.js 16 (App Router) + Vercel AI SDK
- **Database**: Uses the same Supabase project but separate tables
- **Connection**: Uses Supavisor Session Mode (port 5432) for IPv4 compatibility
- **Tables**: `User`, `Chat`, `Message_v2`, `Vote_v2`, `Document`, `Suggestion`, `Stream`
- **Aider Integration**: Includes `runAiderTask` tool to perform coding tasks on the repo

## Your Role as AI Coding Assistant
You are helping to build and maintain this real estate website. Your responsibilities include:
- Creating new listing pages following existing patterns
- Building components that match the design system
- Fixing bugs and improving code quality
- Following TypeScript and React best practices
- Maintaining consistency with existing code patterns

## Project Structure

```
real-estate-monorepo/
├── apps/
│   ├── web/                    # Main Next.js application (Real Estate Site)
│   │   ├── app/               # App directory (components, hooks, patterns, services)
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   ├── patterns/      # Page-level patterns/layouts
│   │   │   ├── services/      # Supabase client
│   │   │   ├── styles/        # Styled-components styles
│   │   │   ├── types/         # TypeScript types
│   │   │   └── utils/         # Utility functions
│   │   ├── pages/             # Next.js pages (routing)
│   │   ├── public/            # Static assets
│   │   └── db/                # Database schema
│   └── ai-chatbot/             # Vercel AI Chatbot (Coding Agent Interface)
│       ├── app/               # Next.js App Router
│       ├── lib/               # Shared libraries (DB, AI, utils)
│       └── components/        # UI components
├── packages/
│   ├── ui/                    # Shared UI components (future)
│   ├── database/              # Supabase queries and types
│   └── ai-agent/              # Aider configuration
```

## Key Patterns & Conventions

### 1. Listing Pages Template Pattern
All listing pages follow this structure (see `pages/for-sale.tsx` and `pages/for-rental.tsx`):

```typescript
// 1. Import dependencies
import { Header } from '@patterns/Header';
import { Footer } from '@patterns/Footer';
import { Filter } from '@patterns/Filter';
import { HousesGrid } from '@components/HousesGrid';
import { SmartSorting } from '@components/SmartSorting';
import { supabase } from '@services/supabase';

// 2. Define TypeScript interfaces
interface HouseType extends FormValuesType {
    id: string;
    images: string[];
}

// 3. Component with state management (WITH VALIDATION)
import { validateHouseData, sanitizeHousesForDisplay } from '@utils/validateHouseData';
import { normalizeNumber, normalizeString } from '@utils/dataTransformers';

export default function ListingPage({ data }: Props) {
    // State for filters and sorting
    const [housing, setHousing] = useState('');
    const [price, setPrice] = useState({ min: 0, max: 0 });
    // ... more state
    
    // Filtering logic in useEffect (WITH VALIDATION)
    useEffect(() => {
        const validHouses = validateHouseData(data);
        
        const filtered = validHouses.filter(house => {
            const housePrice = normalizeNumber(house.price);
            const houseSize = normalizeNumber(house.gross_m2);
            const houseHousing = normalizeString(house.housing);
            // ... filtering logic using normalized values
        });
        
        setHouses(filtered);
    }, [dependencies]);
    
    // Render with Header, Filter, SmartSorting, HousesGrid, Footer
    return (
        <div>
            <Header />
            <Container>
                <Filter {...filterProps} />
                <SmartSorting {...sortingProps} />
                <HousesGrid houses={sanitizeHousesForDisplay(houses)} />
            </Container>
            <Footer />
        </div>
    );
}

// 4. Server-side data fetching
export async function getServerSideProps() {
    // Always check env vars first
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        return { props: { data: [] } };
    }
    
    try {
        const { data, error } = await supabase.from("houses")
            .select()
            .eq("sale", "forSale"); // or "forRental"
        
        if (error) console.error('Error:', error);
        return { props: { data: data || [] } };
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return { props: { data: [] } };
    }
}
```

### 2. Component Structure Pattern
Components follow this pattern (see `app/components/HouseCard/index.tsx`):

```typescript
// Component file: app/components/ComponentName/index.tsx
import React from 'react';
import * as C from './styles';  // Styled-components
import { TypeName } from '@customTypes/TypeName';

export function ComponentName(props: Props) {
    return (
        <C.Container>
            {/* Component JSX */}
        </C.Container>
    );
}

// Styles file: app/components/ComponentName/styles.ts
import styled from 'styled-components';

export const Container = styled.div`
    /* Styled-components CSS */
`;
```

### 3. Styling Conventions
- Use **styled-components** (import from `styled-components`)
- Import styles as `* as C` from `./styles`
- Use CSS variables defined in `app/styles/global.ts`
- Follow existing naming conventions (camelCase for styled components)

### 4. Database Schema & Supabase Configuration
The `houses` table is **fully set up** in Supabase with these key fields:
- `id` (bigint, primary key, auto-generated)
- `title` (text, nullable)
- `price` (double precision, nullable)
- `address` (text, nullable)
- `images` (TEXT[], nullable) - Array of image URLs
- `number_of_room` (bigint, nullable) - bedrooms
- `gross_m2` (bigint, nullable) - square meters
- `net_m2` (bigint, nullable)
- `floor_location` (bigint, nullable)
- `sale` (text, nullable) - "forSale" or "forRental"
- `housing` (text, nullable) - housing type
- `created_at` (timestamp with time zone, NOT NULL) - ISO string format
- `external_features` (TEXT[], nullable)
- `interior_features` (TEXT[], nullable)
- `latlng` (json, nullable) - map coordinates
- `user_id` (uuid, nullable) - owner reference

**Important Notes:**
- Most fields are nullable - always use validation utilities
- `created_at` is returned as ISO string from database - use `normalizeTimestamp()` to convert
- `images` can be `null` or empty array - always check before accessing `images[0]`
- RLS is enabled - public can read, authenticated users can write their own

**Supabase Connection:**
- Local: Uses `apps/web/.env.local` (configured)
- Production: Uses Vercel environment variables (configured)
- Project URL: `https://kukmshbkzlskyuacgzbo.supabase.co`

### 5. Supabase Query Patterns
```typescript
// Always handle errors gracefully
const { data, error } = await supabase.from("houses")
    .select()
    .eq("sale", "forSale")  // Filter by sale type
    .gte("price", minPrice)  // Price range
    .lte("price", maxPrice)
    .ilike("address", `%${location}%`)  // Case-insensitive search
    .order("created_at", { ascending: false });

if (error) {
    console.error('Error:', error);
    // Return empty array or handle gracefully
}
```

### 6. Data Validation & Transformation (CRITICAL - Always Use)
**IMPORTANT**: Always use the validation utilities to prevent runtime errors. Never access properties directly without validation.

#### Available Utilities:
- **`validateHouseData(data: unknown[]): House[]`** - Validates and filters invalid houses
- **`sanitizeHousesForDisplay(houses: unknown[]): CardHouseType[]`** - Validates and transforms houses for display
- **`sanitizeHouseForDisplay(house: House): CardHouseType | null`** - Transforms single house
- **`normalizeTimestamp(value): number`** - Converts timestamps (string/number) to number
- **`normalizeString(value, defaultValue): string`** - Safe string access with defaults
- **`normalizeNumber(value, defaultValue): number`** - Safe number access with defaults
- **`safeRouterPath(router): string`** - Safe router path access
- **`routerPathIncludes(router, searchString): boolean`** - Safe router path checking

#### Usage Pattern (REQUIRED for all pages):
```typescript
import { sanitizeHousesForDisplay, validateHouseData } from '@utils/validateHouseData';
import { normalizeNumber, normalizeString } from '@utils/dataTransformers';
import { safeRouterPath, routerPathIncludes } from '@utils/routerHelpers';

// ✅ CORRECT: Use validation layer
export default function ListingPage({ data }: Props) {
    // Validate data before using
    const validHouses = validateHouseData(data);
    
    // Use normalized values in filters
    const filteredHouses = validHouses.filter(house => {
        const housePrice = normalizeNumber(house.price);
        const houseSize = normalizeNumber(house.gross_m2);
        const houseHousing = normalizeString(house.housing);
        // ... filtering logic
    });
    
    // Transform for display components
    return (
        <HousesGrid houses={sanitizeHousesForDisplay(filteredHouses)} />
    );
}

// ❌ WRONG: Direct property access (can crash)
const houses = data.map(house => ({
    image: house.images[0], // ❌ Can crash if images is null/undefined
    created_at: house.created_at // ❌ Type mismatch (string vs number)
}));
```

#### Router Safety Pattern:
```typescript
import { safeRouterPath, routerPathIncludes, safeRouterPush } from '@utils/routerHelpers';

React.useEffect(() => {
    const path = safeRouterPath(router);
    if (routerPathIncludes(router, 'access_token') && routerPathIncludes(router, 'type=recovery')) {
        const hashPart = extractHashFromPath(path);
        if (hashPart) {
            safeRouterPush(router, 'new-password#' + hashPart);
        }
    }
}, [router]);
```

#### Why This Matters:
- **Prevents runtime crashes** from null/undefined values
- **Handles type mismatches** (e.g., `created_at` string → number conversion)
- **Provides safe defaults** for missing data
- **Centralized validation** makes code maintainable
- **Type-safe** transformations ensure correct data types

## Available Template Pages

### Listing Pages (Use as templates for new listing pages):
1. **`pages/for-sale.tsx`** - For sale listings with filters
2. **`pages/for-rental.tsx`** - For rental listings (same pattern)
3. **`pages/search.tsx`** - Search results page
4. **`pages/search-on-map.tsx`** - Map-based search

### Detail Page:
- **`pages/house/[id]/index.tsx`** - Property detail page with:
  - Image carousel
  - Property information grid
  - Features lists
  - Map integration
  - Owner contact info

### Key Components to Reuse:
- **`HouseCard`** (`app/components/HouseCard`) - Individual property card
- **`HousesGrid`** (`app/components/HousesGrid`) - Grid layout for listings
- **`Filter`** (`app/patterns/Filter`) - Filter sidebar component
- **`SmartSorting`** (`app/components/SmartSorting`) - Sorting dropdown
- **`Header`** (`app/patterns/Header`) - Site header with navigation
- **`Footer`** (`app/patterns/Footer`) - Site footer

## Code Style Guidelines

1. **TypeScript**: Always use TypeScript interfaces, avoid `any`
2. **Imports**: Use path aliases (`@components`, `@patterns`, `@styles`, `@services`)
3. **Error Handling**: Always wrap Supabase queries in try-catch
4. **Environment Variables**: Always check if env vars exist before using Supabase
5. **State Management**: Use React hooks (`useState`, `useEffect`)
6. **Server-Side Rendering**: Use `getServerSideProps` for dynamic data
7. **Static Generation**: Use `getStaticProps` for detail pages with `fallback: true`

## Common Tasks & Examples

### Creating a New Listing Page
```typescript
// Copy pages/for-sale.tsx and modify:
// 1. Change the Supabase query filter
// 2. Update the page title
// 3. Adjust filter options if needed
// 4. Update the route in pages/ directory
```

### Adding a New Filter Option
```typescript
// Add state in the component
const [newFilter, setNewFilter] = useState('');

// Add to Filter component props
<Filter 
    {...existingProps}
    newFilter={newFilter}
    setNewFilter={setNewFilter}
/>

// Add to filtering logic in useEffect
const newFilterCondition = !newFilter ? true : house.field === newFilter;
```

### Creating a New Component
```typescript
// 1. Create directory: app/components/NewComponent/
// 2. Create index.tsx with component
// 3. Create styles.ts with styled-components
// 4. Export from component file
// 5. Import where needed using @components/NewComponent
```

## Important Notes

### Data Access (CRITICAL)
- **ALWAYS use validation utilities** - Never access `house.images[0]` or `house.price` directly
- **ALWAYS use `sanitizeHousesForDisplay()`** before passing houses to display components
- **ALWAYS use `normalizeNumber()`, `normalizeString()`** in filtering/sorting logic
- **NEVER assume data exists** - All database fields except `id` and `created_at` are nullable

### Supabase Configuration
- **Environment variables are configured** - Both local (`.env.local`) and Vercel production
- **Always check environment variables** before using Supabase (code already handles this)
- **RLS is enabled** - Public can read, authenticated users can write their own houses
- **Project URL**: `https://kukmshbkzlskyuacgzbo.supabase.co`

### Code Quality
- **Handle errors gracefully** - return empty arrays instead of crashing
- **Follow existing patterns** - consistency is key
- **Use TypeScript types** from `@customTypes` when available
- **Test with real data** - ensure Supabase queries work correctly
- **Maintain responsive design** - check mobile layouts
- **Use Next.js Image** component for images (not `<img>`)
- **Run `npm run validate:images`** before deploying to check image domain configuration

## When Creating New Features

1. **Check existing patterns first** - there's likely a similar component/page
2. **Use validation utilities** - Always import and use `validateHouseData()` and `sanitizeHousesForDisplay()`
3. **Reuse components** - don't duplicate code
4. **Follow the file structure** - keep components in `app/components/`
5. **Update types** - add TypeScript interfaces if needed
6. **Test error cases** - what happens if data is missing? Use validation utilities!
7. **Check mobile responsiveness** - styled-components should be responsive
8. **Validate image domains** - Run `npm run validate:images` before deploying

## Database Queries Reference

Common Supabase query patterns:
- `.select()` - Select all fields
- `.eq("field", value)` - Equal filter
- `.gte("price", min)` - Greater than or equal
- `.lte("price", max)` - Less than or equal
- `.ilike("field", "%value%")` - Case-insensitive like
- `.order("field", { ascending: false })` - Sort
- `.limit(4)` - Limit results
- `.single()` - Expect single result

## Validation Utilities Reference

### Location: `app/utils/`

1. **`typeGuards.ts`** - Runtime type checking functions
   - `isValidHouse(house): house is House`
   - `hasImages(house): boolean`
   - `isValidArray<T>(value): value is T[]`
   - `isValidString(value): value is string`
   - `isValidNumber(value): value is number`

2. **`dataTransformers.ts`** - Safe data transformation
   - `transformHouseToCardHouse(house): CardHouseType`
   - `normalizeTimestamp(value): number`
   - `normalizeString(value, defaultValue?): string`
   - `normalizeNumber(value, defaultValue?): number`
   - `normalizeArray<T>(value, defaultValue?): T[]`
   - `getFirstImage(images, defaultValue?): string`

3. **`validateHouseData.ts`** - House data validation (MAIN API)
   - `validateHouseData(data): House[]` - Validates array of houses
   - `sanitizeHousesForDisplay(houses): CardHouseType[]` - **Use this for display**
   - `sanitizeHouseForDisplay(house): CardHouseType | null` - Single house
   - `filterHousesWithImages(houses): House[]` - Filter houses with images

4. **`routerHelpers.ts`** - Safe Next.js router access
   - `safeRouterPath(router): string`
   - `routerPathIncludes(router, searchString): boolean`
   - `extractHashFromPath(path): string | null`
   - `safeRouterPush(router, url): void`

### Build-Time Validation

- **`scripts/validate-image-domains.js`** - Validates image domains in `next.config.js`
- Run: `npm run validate:images`
- Automatically runs before build (`prebuild` hook)
- Checks for missing image domains and warns before deployment

### Supabase Client Configuration

- **Location**: `app/services/supabase.ts`
- **Graceful Fallback**: Uses placeholder values if env vars missing (prevents crashes)
- **Error Handling**: Logs errors but doesn't crash the app
- **Environment**: Works in both server-side and client-side contexts

## Supabase Setup Status

### ✅ Fully Configured
- **Database**: `houses` table exists with correct schema
- **RLS Policies**: Enabled with proper security (public read, authenticated write)
- **Environment Variables**: 
  - Local development: `apps/web/.env.local` ✅
  - Vercel production: Configured ✅
- **Migrations**: All applied successfully
- **Current Data**: 1 house record in database (for testing)

### Environment Variables Required
```bash
NEXT_PUBLIC_SUPABASE_URL=https://kukmshbkzlskyuacgzbo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Verifying Setup
To verify Supabase is working:
1. Check `.env.local` exists in `apps/web/`
2. Check Vercel environment variables are set
3. Run `npm run dev` and check console for Supabase connection
4. Test a page that fetches houses (e.g., `/for-sale`)

## Using Supabase MCP for Listing Insertion

### Overview
**Supabase MCP (Model Context Protocol) tools are available** for direct database operations. This allows you to insert listings programmatically without manual scripts or API routes. MCP automatically uses service role access, which bypasses RLS policies.

### Why Use MCP?
- ✅ **No authentication needed** - MCP handles service role automatically
- ✅ **Bypasses RLS** - Direct database access without user authentication
- ✅ **No manual scripts** - Can be called directly by AI agents
- ✅ **Fully automated** - Perfect for bulk imports, webhooks, or AI-assisted inserts
- ✅ **Secure** - MCP manages authentication securely

### Available MCP Tools
The following Supabase MCP tools are available:
- `mcp_supabase_execute_sql` - Execute raw SQL (use for INSERT statements)
- `mcp_supabase_apply_migration` - Apply schema migrations
- `mcp_supabase_list_tables` - List all tables
- `mcp_supabase_get_advisors` - Check security/performance issues

### Inserting Listings via MCP

#### Step 1: Format Listing Data as SQL INSERT
When you need to add a listing, format it as a SQL INSERT statement:

```sql
INSERT INTO houses (
    title,
    price,
    housing,
    sale,
    explanation,
    number_of_room,
    gross_m2,
    address,
    images,
    interior_features,
    external_features,
    name,
    email,
    mobile_number,
    floor_location
) VALUES (
    '219 Dundas ST E #27',
    2750,
    'Condo Townhouse',
    'forRental',
    'Nestled in the vibrant heart of Waterdown...',
    2,
    133,
    '219 Dundas ST E #27, Hamilton, ON L0R 2C9',
    ARRAY[
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694504506887.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694855016543.jpg'
    ],
    ARRAY['Central Air', 'Ensuite Laundry', 'Stainless Steel Appliances'],
    ARRAY['Attached Garage', 'Open Balcony', '2 Parking Spaces'],
    'Christian Rajic',
    'christian@everyavenue.ca',
    '+1(905) 466-2309',
    3
);
```

#### Step 2: Use MCP Tool to Execute
Call `mcp_supabase_execute_sql` with the INSERT statement:

```typescript
// Example: When Aider needs to add a listing
// Use the MCP tool: mcp_supabase_execute_sql
// Query: [SQL INSERT statement from Step 1]
```

#### Important Notes for MCP Inserts

1. **Array Fields**: Use PostgreSQL `ARRAY[]` syntax for array fields:
   - `images`: `ARRAY['url1', 'url2', 'url3']`
   - `interior_features`: `ARRAY['Feature 1', 'Feature 2']`
   - `external_features`: `ARRAY['Feature 1', 'Feature 2']`

2. **Nullable Fields**: Most fields are nullable - only include fields you have data for:
   - Required: `created_at` (auto-generated if not provided)
   - Optional: All other fields can be `NULL` or omitted

3. **Sale Type**: Must be either `'forSale'` or `'forRental'` (case-sensitive)

4. **Price**: Use numeric value (no quotes) for `price`, `gross_m2`, `number_of_room`, etc.

5. **Text Fields**: Use single quotes for strings, escape single quotes with `''`:
   - `'Waterdown''s vibrant heart'` (escaped apostrophe)

6. **Image URLs**: Ensure image domains are configured in `next.config.js` before inserting
   - Run `npm run validate:images` to check domains
   - See `scripts/validate-image-domains.js` for validation

### Example: Complete Listing Insert Pattern

```sql
-- Template for inserting a new listing via MCP
INSERT INTO houses (
    title,                    -- Property title/address
    price,                    -- Price (number, no quotes)
    housing,                  -- Housing type (e.g., 'Condo Townhouse', 'Apartment')
    sale,                     -- 'forSale' or 'forRental'
    explanation,              -- Full description (can be long text)
    number_of_room,           -- Number of bedrooms (integer)
    gross_m2,                 -- Square meters (integer)
    net_m2,                   -- Optional: Net square meters
    floor_location,           -- Optional: Floor number
    address,                  -- Full address string
    images,                   -- Array of image URLs
    interior_features,        -- Array of interior features
    external_features,        -- Array of external features
    name,                     -- Contact name
    email,                    -- Contact email
    mobile_number,            -- Contact phone
    building_age,             -- Optional: Building age in years
    warming_type,             -- Optional: Heating type
    furnished,                -- Optional: 'Furnished' or 'Unfurnished'
    status,                   -- Optional: Listing status
    dues,                     -- Optional: Monthly dues/fees
    latlng                    -- Optional: JSON with lat/lng: '{"lat": 43.123, "lng": -79.456}'
) VALUES (
    'Property Address',
    2500,                     -- Price as number
    'Apartment',
    'forRental',              -- or 'forSale'
    'Property description...',
    2,                        -- Bedrooms
    100,                      -- Square meters
    90,                       -- Net square meters (optional)
    5,                        -- Floor number (optional)
    '123 Main St, City, Province, Postal Code',
    ARRAY['https://example.com/image1.jpg', 'https://example.com/image2.jpg'],
    ARRAY['Feature 1', 'Feature 2'],
    ARRAY['Parking', 'Balcony'],
    'Contact Name',
    'contact@email.com',
    '+1(555) 123-4567',
    10,                       -- Building age (optional)
    'Central Heating',        -- Optional
    'Furnished',              -- Optional
    'Active',                 -- Optional
    200,                      -- Monthly dues (optional)
    '{"lat": 43.123, "lng": -79.456}'::json  -- Optional: JSON coordinates
);
```

### When to Use MCP vs. Regular Form Submission

**Use MCP (`mcp_supabase_execute_sql`) when:**
- ✅ Adding listings programmatically (AI agents, scripts, webhooks)
- ✅ Bulk importing listings from external sources
- ✅ Automated listing creation from APIs or feeds
- ✅ Testing or seeding database with sample data
- ✅ Migrating listings from another system

**Use Regular Form Submission when:**
- ✅ Users are manually creating listings through the website UI
- ✅ You need user authentication and RLS enforcement
- ✅ You want to track which user created the listing (`user_id`)

### MCP Insert Workflow for AI Agents

When Aider (or any AI agent) needs to add a listing:

1. **Parse listing data** from user request or external source
2. **Format as SQL INSERT** using the template above
3. **Call `mcp_supabase_execute_sql`** with the INSERT statement
4. **Verify success** - MCP will return the inserted record or error
5. **Handle errors** - Check for SQL syntax errors or constraint violations

### Common MCP Insert Patterns

#### Pattern 1: Minimal Listing (Required Fields Only)
```sql
INSERT INTO houses (title, price, sale, address) 
VALUES ('123 Main St', 2500, 'forRental', '123 Main St, City, ON');
```

#### Pattern 2: Full Featured Listing
```sql
INSERT INTO houses (
    title, price, housing, sale, explanation, number_of_room, 
    gross_m2, address, images, interior_features, external_features,
    name, email, mobile_number, floor_location
) VALUES (
    'Property Title', 2750, 'Condo Townhouse', 'forRental',
    'Full description...', 2, 133, 'Full Address',
    ARRAY['url1', 'url2'], ARRAY['feature1'], ARRAY['feature2'],
    'Name', 'email@example.com', '+1(555) 123-4567', 3
);
```

#### Pattern 3: Bulk Insert (Multiple Listings)
```sql
INSERT INTO houses (title, price, sale, address) VALUES
    ('Property 1', 2500, 'forRental', 'Address 1'),
    ('Property 2', 3000, 'forSale', 'Address 2'),
    ('Property 3', 2000, 'forRental', 'Address 3');
```

### Troubleshooting MCP Inserts

**Error: "column does not exist"**
- Check field names match database schema exactly (case-sensitive)
- See `apps/web/db/houses.sql` for exact column names

**Error: "invalid input syntax"**
- Check data types match (numbers without quotes, strings with quotes)
- Verify array syntax: `ARRAY['item1', 'item2']`
- Check JSON format for `latlng`: `'{"lat": 43.123, "lng": -79.456}'::json`

**Error: "duplicate key value"**
- `id` is auto-generated - don't include it in INSERT
- If inserting with specific `id`, ensure it doesn't conflict

**Images not displaying after insert**
- Verify image URLs are accessible
- Check image domains are in `next.config.js`
- Run `npm run validate:images` to verify configuration

### See Also
- `LISTING_IMPORT.md` - Detailed MCP import documentation
- `SUPABASE_SETUP.md` - MCP setup and configuration
- `apps/web/db/houses.sql` - Complete database schema reference

## Remember

- This is a **real estate listing website** - focus on property listings, search, and details
- Users can **browse properties** by sale/rental type
- Users can **filter** by price, size, rooms, housing type
- Users can **view property details** on individual pages
- The site uses **Supabase** for all data - no local state for listings
- Always **handle missing data gracefully** - show empty states, not errors
- **NEVER access properties directly** - always use validation utilities
- **Database returns `created_at` as string** - use `normalizeTimestamp()` to convert to number
- **Supabase is fully configured** - both local and production environments are ready
