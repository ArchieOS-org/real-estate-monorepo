import React, { useState, useEffect } from 'react';
import * as C from '@styles/searchOnMap';
import { Header } from '@patterns/Header';
import { Footer } from '@patterns/Footer';
import { Filter } from '@patterns/Filter';
import Head from 'next/head';
import { LatLngLiteral } from 'leaflet';
import dynamic from 'next/dynamic';
import { FormValuesType } from '@customTypes/FormValuesType';
import { supabase } from '@services/supabase';
import { validateHouseData } from '@utils/validateHouseData';
import { normalizeNumber, normalizeString } from '@utils/dataTransformers';

type PositionNull = {
    lat: null;
    lng: null;
}

const DynamicMap = dynamic(
    () => import('@components/SearchMap'),
    { ssr: false }
)

interface HouseType extends FormValuesType {
    id: string;
    images: string[];
}

type Props = {
    data: HouseType[];
};

export default function SearchOnMap({ data }: Props) {
    const [position, setPosition] = useState<LatLngLiteral | PositionNull>({ lat: null, lng: null });
    const [houses, setHouses] = useState(data);
    const [housing, setHousing] = useState('');
    const [price, setPrice] = useState<{ min: number, max: number }>({ min: 0, max: 0 });
    const [size, setSize] = useState<{ min: number, max: number }>({ min: 0, max: 0 });
    const [numberOfRoom, setNumberOfRoom] = useState(0);

    // GET USER POSITION 
    useEffect(() => {
        async function getPositionFromIp(err?: { code: number, message: string }) {
            const { ip }: { ip: string } = await fetch('https://api.ipify.org/?format=json').then(r => r.json());

            const { latitude, longitude }: {
                latitude: number,
                longitude: number
            } = await fetch(`https://ipapi.co/${ip}/json`).then(r => r.json());
            setPosition({ lat: latitude, lng: longitude });
        }

        function getPosition({ coords }: GeolocationPosition) {
            setPosition({ lat: coords.latitude, lng: coords.longitude });
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(getPosition, getPositionFromIp);
        } else {
            getPositionFromIp();
        }
    }, []);

    // FILTER HOUSES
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
        })
        )
    }, [price, data, housing, size, numberOfRoom]);

    return (
        <>
            <Header />
            <C.Container>
                <Head>
                    <title>Fasthome | Search on map</title>
                </Head>
                <Filter
                    {...{
                        setHousing,
                        setPrice,
                        setSize,
                        setNumberOfRoom
                    }}
                />
                {position.lat && <DynamicMap houses={houses} position={position} />}
            </C.Container>
            <Footer />
        </>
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
        const { data, error } = await supabase.from("houses").select();

        if (error) {
            console.error('Error fetching houses data:', error);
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