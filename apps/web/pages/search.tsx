import React, { useEffect, useState } from 'react';
import * as C from '@styles/search';
import { Header } from '@patterns/Header';
import { InputContainer } from '@patterns/Banner/styles';
import { HousesGrid } from '@components/HousesGrid';
import { supabase } from '@services/supabase';
import { FormValuesType } from '@customTypes/FormValuesType';
import Head from 'next/head';
import { Footer } from '@patterns/Footer';
import { GetServerSideProps } from 'next';
import searchIcon from '@images/search-icon.svg';
import Image from 'next/image';
import { SearchInput } from '@components/SearchInput';
import { sanitizeHousesForDisplay } from '@utils/validateHouseData';

interface HouseType extends FormValuesType {
    id: string;
    images: string[];
}

type Props = {
    data: HouseType[];
    query: string;
}

export default function ForSale({ data, query }: Props) {
    const [search, setSearch] = useState(query);
    const [houses, setHouses] = useState(data);
    const [resultsTerm, setResultsTerm] = useState(query);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!search) return;
        const { data, error } = await supabase.from("houses")
            .select()
            .ilike('title', "%" + search + "%");
        setResultsTerm(search);
        data && setHouses(data);
    }

    return (
        <div>
            <Header />
            <C.Container>
                <Head>
                    <title>Fasthome | {resultsTerm}</title>
                </Head>
                <C.Title>Results for: <span>{resultsTerm}</span></C.Title>
                <C.InputWrapper>
                    <SearchInput />
                </C.InputWrapper>
                {
                    houses.length ? (
                        <HousesGrid houses={sanitizeHousesForDisplay(houses)} />
                    ) :
                        <C.ResultNotFound>
                            <C.NoResultsImage>
                            <Image src={searchIcon} layout="fill" alt="no results image" />
                            </C.NoResultsImage>
                            <p>No Results Found!</p>
                        </C.ResultNotFound>
                }
            </C.Container>
            <Footer />
        </div>
    )
}

export const getServerSideProps: GetServerSideProps = async function ({ query }) {
    // Check if Supabase is properly configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        console.error('Supabase environment variables are missing');
        return {
            props: { data: [], query: query.q || '' }
        };
    }

    try {
        const { data, error } = await supabase.from("houses")
            .select()
            .ilike('title', typeof query.q === 'string' ? "%" + query.q + "%" ?? '' : '');

        if (error) {
            console.error('Error fetching search data:', error);
        }

        return {
            props: { data: data || [], query: query.q || '' }
        };
    } catch (error) {
        console.error('Error in getServerSideProps:', error);
        return {
            props: { data: [], query: query.q || '' }
        };
    }
}