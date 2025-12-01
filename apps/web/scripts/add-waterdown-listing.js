// Script to add Waterdown condo townhouse rental listing to Supabase
// Run with: node scripts/add-waterdown-listing.js

require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase environment variables');
    console.error('Make sure .env.local exists with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const listing = {
    title: '219 Dundas ST E #27',
    price: 2750,
    housing: 'Condo Townhouse',
    sale: 'forRental',
    explanation: `Nestled in the vibrant heart of Waterdown at "The Tannery," this 1433 sqft, 2-bedroom, 2.5-bathroom modern townhome offers a true urban oasis. This quiet unit, set back from the road and in excellent condition with fresh paint and carpet, provides a practical main-floor foyer with a double closet and interior garage access. Ascend to the sunlit second level, where an open-concept living and dining area shines with bright windows and features french doors that open to a private balcony. This space flows seamlessly into the modern kitchen, which is well-appointed with a peninsula island, extended cabinets, and stainless steel appliances. The third level features the primary bedroom, which offers his & her closets and a private 4-piece ensuite. Completing this floor are a second bedroom, an additional 4-piece main bathroom, and the ultimate convenience of an upper-level laundry closet. This prime location blends upscale amenities with a charming small-town ambiance, placing you steps from local dining, shops, parks, the library, and Waterdown's numerous bike and walking trails, while still offering easy access for commuters to the 407, 403, QEW, and the Aldershot GO Station.`,
    number_of_room: 2,
    gross_m2: 133, // ~1433 sqft converted to m2
    address: '219 Dundas ST E #27, Hamilton, ON L0R 2C9',
    images: [
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694504506887.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694855016543.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152695627319931.jpg'
    ],
    interior_features: [
        'Central Air',
        'Ensuite Laundry',
        'Stainless Steel Appliances',
        'Peninsula Island Kitchen',
        'Extended Cabinets'
    ],
    external_features: [
        'Attached Garage',
        'Open Balcony',
        'North Exposure',
        '2 Parking Spaces'
    ],
    name: 'Christian Rajic',
    email: 'christian@everyavenue.ca',
    mobile_number: '+1(905) 466-2309',
    floor_location: 3 // 3-storey townhouse
};

async function addListing() {
    console.log('Adding Waterdown listing to Supabase...');
    
    const { data, error } = await supabase
        .from('houses')
        .insert([listing])
        .select();

    if (error) {
        console.error('Error adding listing:', error);
        process.exit(1);
    }

    console.log('Successfully added listing!');
    console.log('Listing ID:', data[0].id);
    console.log('Title:', data[0].title);
    console.log('Price: $', data[0].price, '/month');
    console.log('Address:', data[0].address);
}

addListing();
