-- Waterdown Condo Townhouse Rental Listing
-- 219 Dundas ST E #27, Hamilton, ON L0R 2C9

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
    'Nestled in the vibrant heart of Waterdown at "The Tannery," this 1433 sqft, 2-bedroom, 2.5-bathroom modern townhome offers a true urban oasis. This quiet unit, set back from the road and in excellent condition with fresh paint and carpet, provides a practical main-floor foyer with a double closet and interior garage access. Ascend to the sunlit second level, where an open-concept living and dining area shines with bright windows and features french doors that open to a private balcony. This space flows seamlessly into the modern kitchen, which is well-appointed with a peninsula island, extended cabinets, and stainless steel appliances. The third level features the primary bedroom, which offers his & her closets and a private 4-piece ensuite. Completing this floor are a second bedroom, an additional 4-piece main bathroom, and the ultimate convenience of an upper-level laundry closet. This prime location blends upscale amenities with a charming small-town ambiance, placing you steps from local dining, shops, parks, the library, and Waterdown''s numerous bike and walking trails, while still offering easy access for commuters to the 407, 403, QEW, and the Aldershot GO Station.',
    2,
    133,
    '219 Dundas ST E #27, Hamilton, ON L0R 2C9',
    ARRAY[
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694504506887.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152694855016543.jpg',
        'https://img.chime.me/image/fs01/mls-listing/20251128/21/original_X12586640-152695627319931.jpg'
    ],
    ARRAY['Central Air', 'Ensuite Laundry', 'Stainless Steel Appliances', 'Peninsula Island Kitchen', 'Extended Cabinets'],
    ARRAY['Attached Garage', 'Open Balcony', 'North Exposure', '2 Parking Spaces'],
    'Christian Rajic',
    'christian@everyavenue.ca',
    '+1(905) 466-2309'
);
