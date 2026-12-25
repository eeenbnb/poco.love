import { Marquee, UdnHero, UdnLayout } from "@poco.love/components";
import { NextPage } from "next";
import Head from "next/head";

const UDN_IMAGES = [
  {
    src: "/images/udn/normal.webp",
    alt: "うどんのにこみ。桃色のボブヘアに、うどんみたいな白い髪飾り。",
  },
  {
    src: "/images/udn/hoodie.webp",
  },
  {
    src: "/images/udn/jersey.webp",
  },
] as const;

const MARQUEE_WORDS = [
  "こんにこみ",
  "UDON NO NIKOMI",
  "TWITCH",
  "FPS",
  "まったり配信",
  "煮込み中",
] as const;

const Page: NextPage = () => {
  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="color-scheme" content="dark" />
        <meta
          name="description"
          content="VTuber「うどんのにこみ」のホームページ。"
        />
        <link rel="icon" href="data:," />
        <title>うどんのにこみ</title>
        <link rel="preload" as="image" href="/images/udn/hoodie.webp" />
        <link rel="preload" as="image" href="/images/udn/jersey.webp" />
      </Head>

      <UdnLayout>
        <UdnHero images={UDN_IMAGES} />
        <Marquee items={MARQUEE_WORDS} />
      </UdnLayout>
    </>
  );
};

export default Page;
