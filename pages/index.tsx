/*
  Scaffold for ranking-atlas-ch
  - Next.js app with Tailwind CSS
  - MapLibre map with placeholder canton-level data
*/

import dynamic from 'next/dynamic';
import Head from 'next/head';
import { useEffect, useState } from 'react';

const Map = dynamic(() => import('../components/Map'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Ranking Atlas CH</title>
        <meta name="description" content="Canton-level rankings for Swiss data" />
      </Head>
      <main className="min-h-screen bg-gray-50">
        <header className="p-4 text-center text-2xl font-bold">Ranking Atlas – Switzerland</header>
        <Map />
      </main>
    </>
  );
}