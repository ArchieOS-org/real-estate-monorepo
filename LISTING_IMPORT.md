# Listing Import via Supabase MCP

This document provides detailed examples and patterns for inserting real estate listings into the database using Supabase MCP (Model Context Protocol) tools.

## Quick Start

To insert a listing via MCP, use the `mcp_supabase_execute_sql` tool with a SQL INSERT statement:

```sql
INSERT INTO houses (
    title, price, sale, address, images
) VALUES (
    '123 Main Street',
    2500,
    'forRental',
    '123 Main Street, Toronto, ON M5H 2N2',
    ARRAY['https://example.com/image1.jpg']
);
```

## Why Use MCP?

- **No Authentication Required**: MCP automatically uses service role access
- **Bypasses RLS**: Direct database access without user authentication
- **Fully Automated**: Perfect for AI agents, scripts, webhooks, or bulk imports
- **Secure**: MCP handles authentication securely behind the scenes

## Database Schema Reference

The `houses` table has the following structure (see `apps/web/db/houses.sql`):

### Required Fields
- `id` - Auto-generated, don't include in INSERT
- `created_at` - Auto-generated timestamp, optional to include

### Common Fields
- `title` (text) - Property title/address
- `price` (double precision) - Price as number
- `sale` (text) - Must be `'forSale'` or `'forRental'`
- `address` (text) - Full address string
- `housing` (text) - Housing type (e.g., 'Apartment', 'Condo Townhouse', 'House')
- `explanation` (text) - Full property description
- `number_of_room` (bigint) - Number of bedrooms
- `gross_m2` (bigint) - Square meters
- `images` (TEXT[]) - Array of image URLs
- `interior_features` (TEXT[]) - Array of interior features
- `external_features` (TEXT[]) - Array of external features
- `name` (text) - Contact name
- `email` (text) - Contact email
- `mobile_number` (text) - Contact phone number

### Optional Fields
- `net_m2` (bigint) - Net square meters
- `floor_location` (bigint) - Floor number
- `building_age` (bigint) - Building age in years
- `warming_type` (text) - Heating type
- `furnished` (text) - 'Furnished' or 'Unfurnished'
- `status` (text) - Listing status
- `dues` (double precision) - Monthly dues/fees
- `latlng` (json) - Coordinates as JSON: `'{"lat": 43.123, "lng": -79.456}'::json`
- `user_id` (uuid) - Owner reference (for authenticated users)

## Insert Patterns

### Pattern 1: Minimal Listing

```sql
INSERT INTO houses (title, price, sale, address) 
VALUES (
    '123 Main Street',
    2500,
    'forRental',
    '123 Main Street, Toronto, ON M5H 2N2'
);
```

### Pattern 2: Standard Rental Listing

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
    mobile_number
) VALUES (
    '219 Dundas ST E #27',
    2750,
    'Condo Townhouse',
    'forRental',
    'Nestled in the vibrant heart of Waterdown at "The Tannery," this 1433 sqft, 2-bedroom, 2.5-bathroom modern townhome offers a true urban oasis.',
    2,
    133,
    '219 Dundas ST E #27, Hamilton, ON L0R 2C9',
    ARRAY[
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694504506887.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694855016543.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152695627319931.jpg'
    ],
    ARRAY[
        'Central Air',
        'Ensuite Laundry',
        'Stainless Steel Appliances',
        'Peninsula Island Kitchen',
        'Extended Cabinets'
    ],
    ARRAY[
        'Attached Garage',
        'Open Balcony',
        'North Exposure',
        '2 Parking Spaces'
    ],
    'Christian Rajic',
    'christian@everyavenue.ca',
    '+1(905) 466-2309'
);
```

### Pattern 3: For Sale Listing with Coordinates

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
    latlng,
    name,
    email,
    mobile_number,
    floor_location,
    building_age
) VALUES (
    '456 Oak Avenue',
    750000,
    'House',
    'forSale',
    'Beautiful 3-bedroom family home in quiet neighborhood.',
    3,
    200,
    '456 Oak Avenue, Mississauga, ON L5A 1B2',
    ARRAY[
        'https://example.com/house1.jpg',
        'https://example.com/house2.jpg'
    ],
    '{"lat": 43.5890, "lng": -79.6441}'::json,
    'Jane Smith',
    'jane@realestate.com',
    '+1(416) 555-1234',
    1,
    15
);
```

### Pattern 4: Bulk Insert (Multiple Listings)

```sql
INSERT INTO houses (title, price, sale, address, number_of_room, gross_m2) VALUES
    ('Property 1', 2000, 'forRental', 'Address 1', 1, 50),
    ('Property 2', 3000, 'forRental', 'Address 2', 2, 80),
    ('Property 3', 500000, 'forSale', 'Address 3', 3, 150),
    ('Property 4', 2500, 'forRental', 'Address 4', 2, 70);
```

## Data Type Guidelines

### Numbers
- Use numeric values without quotes: `2500`, `133`, `3`
- For decimals: `2750.50` (double precision)

### Strings
- Use single quotes: `'forRental'`, `'Condo Townhouse'`
- Escape single quotes with double single quotes: `'Waterdown''s vibrant heart'`
- Case-sensitive: `'forRental'` not `'forrental'`

### Arrays
- Use PostgreSQL `ARRAY[]` syntax:
  ```sql
  ARRAY['item1', 'item2', 'item3']
  ```
- Empty array: `ARRAY[]::TEXT[]`
- Can be `NULL` if omitted

### JSON (for latlng)
- Format: `'{"lat": 43.123, "lng": -79.456}'::json`
- Must include `::json` type cast
- Use double quotes for JSON keys and string values

### NULL Values
- Most fields are nullable
- Omit fields you don't have data for (they'll be NULL)
- Or explicitly set: `NULL`

## Common Field Values

### Sale Type (`sale`)
- `'forSale'` - Property for sale
- `'forRental'` - Property for rent

### Housing Type (`housing`)
Common values:
- `'Apartment'`
- `'Condo Townhouse'`
- `'House'`
- `'Townhouse'`
- `'Condo'`
- `'Duplex'`
- `'Semi-Detached'`

### Furnished (`furnished`)
- `'Furnished'`
- `'Unfurnished'`
- `NULL` (not specified)

### Status (`status`)
- `'Active'`
- `'Pending'`
- `'Sold'`
- `'Rented'`
- `NULL` (not specified)

## Image URL Requirements

### Before Inserting
1. **Verify image domains** are configured in `next.config.js`
2. Run `npm run validate:images` to check configuration
3. Ensure image URLs are publicly accessible

### Image URL Format
- Use full URLs: `https://example.com/image.jpg`
- Array format: `ARRAY['url1', 'url2', 'url3']`
- At least one image recommended for display

### Example Image Arrays
```sql
-- Single image
ARRAY['https://example.com/image.jpg']

-- Multiple images
ARRAY[
    'https://example.com/image1.jpg',
    'https://example.com/image2.jpg',
    'https://example.com/image3.jpg'
]

-- Empty array (not recommended)
ARRAY[]::TEXT[]
```

## Using MCP Tool

### Step-by-Step Process

1. **Format your listing data** as a SQL INSERT statement using one of the patterns above

2. **Call the MCP tool**:
   ```
   Tool: mcp_supabase_execute_sql
   Query: [Your SQL INSERT statement]
   ```

3. **Verify success**: MCP will return the inserted record(s) or an error message

4. **Handle errors**: Check for:
   - SQL syntax errors
   - Data type mismatches
   - Constraint violations
   - Missing required fields

### Example MCP Call

```json
{
  "tool": "mcp_supabase_execute_sql",
  "query": "INSERT INTO houses (title, price, sale, address) VALUES ('123 Main St', 2500, 'forRental', '123 Main St, Toronto, ON');"
}
```

## Error Handling

### Common Errors and Solutions

**Error: "column does not exist"**
- **Cause**: Field name doesn't match database schema
- **Solution**: Check `apps/web/db/houses.sql` for exact column names
- **Note**: Column names are case-sensitive

**Error: "invalid input syntax for type double precision"**
- **Cause**: Using quotes around numeric values
- **Solution**: Remove quotes: `2500` not `'2500'`

**Error: "invalid input syntax for type bigint"**
- **Cause**: Using quotes or decimals for integer fields
- **Solution**: Use integers: `2` not `'2'` or `2.0`

**Error: "syntax error at or near 'ARRAY'"**
- **Cause**: Incorrect array syntax
- **Solution**: Use `ARRAY['item1', 'item2']` format

**Error: "invalid input syntax for type json"**
- **Cause**: Incorrect JSON format for `latlng`
- **Solution**: Use `'{"lat": 43.123, "lng": -79.456}'::json` format

**Images not displaying after insert**
- **Cause**: Image domain not configured in `next.config.js`
- **Solution**: 
  1. Add domain to `next.config.js` images.domains
  2. Run `npm run validate:images` to verify
  3. Redeploy if needed

## Best Practices

1. **Always validate image domains** before inserting listings with images
2. **Use consistent data formats** (e.g., phone numbers, addresses)
3. **Include at least one image** for better user experience
4. **Test with minimal data first** before inserting full listings
5. **Verify data types** match schema exactly
6. **Handle NULL values** appropriately (omit or set explicitly)
7. **Use bulk inserts** for multiple listings to improve performance

## Integration Examples

### AI Agent Integration
When Aider or another AI agent needs to add a listing:

1. Parse listing data from user request
2. Format as SQL INSERT using patterns above
3. Call `mcp_supabase_execute_sql` with the INSERT
4. Return success/error to user

### Webhook Integration
For webhook-triggered imports:

1. Receive listing data from webhook
2. Transform to SQL INSERT format
3. Call MCP tool programmatically
4. Log results for monitoring

### Bulk Import Script
For importing from CSV or external API:

1. Read source data
2. Transform each record to SQL INSERT
3. Use bulk insert pattern for efficiency
4. Handle errors and log results

## Related Documentation

- `AIDER_CONTEXT.md` - Main project context with MCP usage overview
- `SUPABASE_SETUP.md` - Supabase setup and MCP configuration
- `apps/web/db/houses.sql` - Complete database schema
- `apps/web/scripts/validate-image-domains.js` - Image domain validation

## Support

For issues or questions:
1. Check error messages for specific SQL errors
2. Verify schema matches `apps/web/db/houses.sql`
3. Test with minimal INSERT first
4. Check `SUPABASE_SETUP.md` for MCP configuration

