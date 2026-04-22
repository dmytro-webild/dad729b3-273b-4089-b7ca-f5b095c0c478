"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Heart, MapPin, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="subtle-shadow"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "ホーム",
          id: "hero",
        },
        {
          name: "つる平について",
          id: "about",
        },
        {
          name: "お料理",
          id: "features",
        },
        {
          name: "お客様の声",
          id: "testimonials",
        },
        {
          name: "アクセス",
          id: "contact",
        },
      ]}
      brandName="居酒屋 つる平"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="湘南台の心温まる隠れ家、居酒屋つる平"
      description="赤い提灯が目印。気さくなママとスタッフが、旬の食材とこだわりのお酒でおもてなしします。"
      buttons={[
        {
          text: "メニューを見る",
          href: "#features",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/panoramic-view-holiday-glowing-backdrop_23-2148055480.jpg",
          imageAlt: "Izakaya Atmosphere",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/shanghai-old-building_649448-3925.jpg",
          imageAlt: "Yakitori",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/nice-cupcakes-inside-oven_23-2147758422.jpg",
          imageAlt: "Sake",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/chinese-old-house_1127-3656.jpg",
          imageAlt: "Interior",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-wooden-table-front-blurred-house-backdrop_23-2147907214.jpg",
          imageAlt: "Staff",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-cut-tomatoes-grated-cheese_132075-8848.jpg",
          imageAlt: "Entrance",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="毎日が気軽な憩いの場"
      description="湘南台駅から徒歩3分。お一人様でもグループでも、気兼ねなく楽しめるアットホームな空間です。カウンターでママとの会話を楽しむもよし、テーブル席でゆっくり語らうもよし。"
      imageSrc="http://img.b2bpic.net/free-photo/happy-woman-making-order-while-talking-black-waitress-cafe_637285-8068.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "絶品鶏皮焼き鳥",
          description: "塩味でパリッパリに焼き上げた当店の看板メニュー。ぜひ一度ご賞味ください。",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-hot-fried-sushi-rolls-with-salmon-avocado-cheese-served-with-ginger-wasabi-plate-wooden-table_141793-8448.jpg",
        },
        {
          title: "厳選の日本酒",
          description: "「〆張り」などの冷酒をご用意。お料理との相性は抜群です。",
          imageSrc: "http://img.b2bpic.net/free-photo/rice-bowl_23-2148142564.jpg",
        },
        {
          title: "こだわりのおつまみ",
          description: "自家製シメサバやイカの沖漬けなど、お酒が進む逸品を揃えています。",
          imageSrc: "http://img.b2bpic.net/free-photo/different-sushi-delivery-varieties-sushi-lunch-dinner_132075-14375.jpg",
        },
      ]}
      title="つる平のこだわり"
      description="丁寧に調理された逸品と、厳選した日本酒をご用意しております。"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "鶏皮焼き鳥（塩）",
          price: "¥400",
          variant: "串物",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-plate-with-grilled-chicken-skewers_23-2148632619.jpg",
        },
        {
          id: "2",
          name: "シメサバ",
          price: "¥600",
          variant: "刺身",
          imageSrc: "http://img.b2bpic.net/free-photo/sushi_74190-4350.jpg",
        },
        {
          id: "3",
          name: "イカの沖漬け",
          price: "¥500",
          variant: "一品料理",
          imageSrc: "http://img.b2bpic.net/free-photo/unagi-sweet-egg-sushi_1388-10.jpg",
        },
        {
          id: "4",
          name: "牛スジ煮込み",
          price: "¥550",
          variant: "煮込み",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg",
        },
        {
          id: "5",
          name: "冷酒 〆張り",
          price: "¥700",
          variant: "日本酒",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-bottle-cups-arrangement_23-2149869760.jpg",
        },
        {
          id: "6",
          name: "枝豆",
          price: "¥300",
          variant: "定番",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-kebabs-skewers-with-toast_2829-16318.jpg",
        },
      ]}
      title="お品書き"
      description="自慢の料理をお楽しみください。"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          icon: MapPin,
          title: "駅徒歩",
          value: "3分",
        },
        {
          id: "2",
          icon: Star,
          title: "平均予算",
          value: "¥4,000",
        },
        {
          id: "3",
          icon: Heart,
          title: "お客様満足度",
          value: "5/5",
        },
      ]}
      title="地域の皆さまに愛されて"
      description="長年続く信頼の味とサービスを提供しています。"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "常連さん",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-friends-toasting-with-beer_23-2151607832.jpg",
        },
        {
          id: "2",
          name: "初めての方",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-friends-shaking-hands_23-2148395404.jpg",
        },
        {
          id: "3",
          name: "グループ利用",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-love-pizza_23-2147640617.jpg",
        },
        {
          id: "4",
          name: "仕事帰り",
          imageSrc: "http://img.b2bpic.net/free-photo/excited-joyful-beautiful-woman-gesturing-with-hand_74855-2753.jpg",
        },
        {
          id: "5",
          name: "地元の方",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-eating-conversating-restaurant_23-2148006709.jpg",
        },
      ]}
      cardTitle="お客様の声"
      cardTag="つる平の魅力"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "一人でも入れますか？",
          content: "もちろんです。カウンター席で気楽に飲食をお楽しみいただけます。",
        },
        {
          id: "2",
          title: "予算はどれくらいですか？",
          content: "1人あたり¥3,000〜¥5,000程度で存分にお楽しみいただけます。",
        },
        {
          id: "3",
          title: "喫煙はできますか？",
          content: "店舗にお問い合わせください。",
        },
      ]}
      title="よくあるご質問"
      description="初めてご来店される方へ。"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="アクセス・ご予約"
      title="湘南台のつる平へぜひお越しください"
      description="美味しいお酒と料理をご用意してお待ちしております。"
      buttons={[
        {
          text: "Googleマップで見る",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="居酒屋 つる平"
      copyrightText="© 2024 居酒屋 つる平"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
