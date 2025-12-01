import React, { useEffect, useState } from 'react';
import * as C from '@styles/forSale';
import { Header } from '@patterns/Header';
import { Filter } from '@patterns/Filter';
import { HousesGrid } from '@components/HousesGrid';
import { SmartSorting } from '@components/SmartSorting';
import { supabase } from '@services/supabase';
import { FormValuesType } from '@customTypes/FormValuesType';
import Head from 'next/head';
import { Footer } from '@patterns/Footer';
import { validateHouseData, sanitizeHousesForDisplay } from '@utils/validateHouseData';
import { normalizeNumber, normalizeString } from '@utils/dataTransformers';

interface HouseType extends FormValuesType {
    id: string;
    images: string[];
}

type Props = {
    data: HouseType[];
}

export default function ForSale({ data }: Props) {
    const [housing, setHousing] = useState('');
    const [price, setPrice] = useState({ min: 0, max: 0 });
    const [size, setSize] = useState({ min: 0, max: 0 });
    const [houses, setHouses] = useState<HouseType[]>(data);
    const [numberOfRoom, setNumberOfRoom] = useState(0);
    const [sortMethod, setSortMethod] = useState('mostCurrentFirst');

    useEffect(() => {
        const validHouses = validateHouseData(data);

        setHouses(validHouses.filter(house => {
            const housePrice = normalizeNumber(house.price);
            const houseSize = normalizeNumber(house.gross_m2);
            const houseRooms = normalizeNumber(house.number_of_room);
            const houseHousing = normalizeString(house.housing);

            const priceFilter = housePrice >= price.min ? housePrice <= (price.max > 0 ? price.max : Infinity) : false;
            const housingFilter = housing ? houseHousing === housing : true;
            const sizeFilter = houseSize >= size.min ? houseSize <= (size.max > 0 ? size.max : Infinity) : false;
            const numberOfRoomFilter = numberOfRoom ?
                numberOfRoom === 7 ? houseRooms > 7 :
                    houseRooms === numberOfRoom : true;

            return priceFilter && housingFilter && sizeFilter && numberOfRoomFilter;
        }).sort((a, b) => {
            const priceA = normalizeNumber(a.price);
            const priceB = normalizeNumber(b.price);
            const addrA = normalizeString(a.address);
            const addrB = normalizeString(b.address);
            const createdA = new Date(a.created_at).getTime();
            const createdB = new Date(b.created_at).getTime();

            switch (sortMethod) {
                case "descendingPrice":
                    return priceB - priceA;
                case "increasingPrice":
                    return priceA - priceB;
                case "mostCurrentFirst":
                    return createdB - createdA;
                case "mostOldestFirst":
                    return createdA - createdB;
                case "byAddressAZ":
                    const firstA = addrA[0] || '';
                    const firstB = addrB[0] || '';
                    if (firstA === firstB) return 0;
                    return firstA > firstB ? 1 : -1;
                case "byAddressZA":
                    const firstAZ = addrA[0] || '';
                    const firstBZ = addrB[0] || '';
                    if (firstAZ === firstBZ) return 0;
                    return firstAZ < firstBZ ? 1 : -1;
                default:
                    return 0;
            }
        })
        )
    }, [price, data, housing, size, numberOfRoom, sortMethod]);

    return (
        <div>
            <Header />
            <C.Container>
                <Head>
                    <title>Fasthome | For sale houses</title>
                </Head>
                <Filter
                    {...{
                        setHousing,
                        setPrice,
                        setSize,
                        setNumberOfRoom
                    }}
                />
                <SmartSorting
                    setSortMethod={setSortMethod}
                    resultsFound={houses.length}
                    title="Apartment for sale"
                />
                <HousesGrid houses={sanitizeHousesForDisplay(houses)} />
            </C.Container>
            <Footer />
        </div>
    )
}

export async function getServerSideProps() {
    // Check if Supabase is properly configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        console.error('Supabase environment variables are missing');
        return {
            props: { data: [] }
        };
    }

    try {
        const { data, error } = await supabase.from("houses")
            .select()
            .eq("sale", "forSale");

        if (error) {
            console.error('Error fetching sale data:', error);
        }

        return {
            props: { data: data || [] }
        };
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { data: [] }
        };
    }
}