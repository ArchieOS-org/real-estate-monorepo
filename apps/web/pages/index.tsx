import React from 'react';
import * as C from '@styles/app';
import { Header } from '@patterns/Header';
import { Banner } from '@patterns/Banner';
import { Featured } from '@patterns/Featured';
import { SearchOnMapBanner } from '@patterns/SearchOnMapBanner';
import { FormValuesType } from '@customTypes/FormValuesType';
import Head from 'next/head';
import { supabase } from '@services/supabase';
import { Footer } from '@patterns/Footer';
import { useRouter } from 'next/router';
import { sanitizeHousesForDisplay } from '@utils/validateHouseData';
import { safeRouterPath, extractHashFromPath, routerPathIncludes, safeRouterPush } from '@utils/routerHelpers';

interface HouseType extends FormValuesType {
  id: string;
  images: string[];
}

type Props = {
  rentalData: HouseType[];
  saleData: HouseType[];
}

function Home({ rentalData, saleData }: Props) {
  const router = useRouter();

  React.useEffect(() => {
    const path = safeRouterPath(router);
    if (routerPathIncludes(router, 'access_token') && routerPathIncludes(router, 'type=recovery')) {
      const hashPart = extractHashFromPath(path);
      if (hashPart) {
        safeRouterPush(router, 'new-password#' + hashPart);
      }
    }
  }, [router]);

  return (
    <C.Container>
      <Head>
        <title>Fasthome | Home</title>
      </Head>
      <Header />
      <Banner />
      <main>
        {saleData && saleData.length > 0 && <Featured {...{
          title: 'Featured Sales',
          linkTo: '/for-sale',
          data: sanitizeHousesForDisplay(saleData)
        }} />}
        {rentalData && rentalData.length > 0 && <Featured {...{
          title: 'Featured Rental',
          linkTo: '/for-rental',
          data: sanitizeHousesForDisplay(rentalData)
        }} />}
        <SearchOnMapBanner />
      </main>
      <Footer />
    </C.Container>
  )
}

export async function getServerSideProps() {
  // Check if Supabase is properly configured
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Supabase environment variables are missing');
    return {
      props: {
        saleData: [],
        rentalData: []
      }
    };
  }

  try {
    const { data: saleData, error: saleError } = await supabase.from("houses")
      .select()
      .limit(4)
      .eq("sale", "forSale");

    const { data: rentalData, error: rentalError } = await supabase.from("houses")
      .select()
      .limit(4)
      .eq("sale", "forRental");

    if (saleError) {
      console.error('Error fetching sale data:', saleError);
    }
    if (rentalError) {
      console.error('Error fetching rental data:', rentalError);
    }

    return {
      props: {
        saleData: saleData || [],
        rentalData: rentalData || []
      }
    };
  } catch (error) {
    console.error('Error in getServerSideProps:', error);
    return {
      props: {
        saleData: [],
        rentalData: []
      }
    };
  }
}

export default Home;