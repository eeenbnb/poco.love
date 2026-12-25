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
          content="うどんのにこみ"
        />
        <link rel="icon" href="data:," />
        <title>うどんのにこみ</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* /udn ページ専用でフォントを読み込むためルールを無効化 */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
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
