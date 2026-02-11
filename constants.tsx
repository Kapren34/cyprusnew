
import React from 'react';
import { Plane, Ship, ShieldCheck, Clock, CheckCircle, Headphones, Wallet, MapPin, BadgeCheck } from 'lucide-react';
import { FAQItem, Testimonial } from './types';

export const PHONE_NUMBER = '05338405353';
export const DISPLAY_PHONE = '0533 840 53 53';
export const WHATSAPP_BASE_URL = `https://wa.me/90${PHONE_NUMBER}`;

export const DEFAULT_WHATSAPP_MSG = 'Merhaba, CyprusNewTour üzerinden hizmet almak istiyorum.';

export const SERVICES = [
  {
    title: 'Uçak Bileti',
    icon: <Plane className="w-12 h-12 text-orange-500" />,
    description: 'En uygun fiyatlı uçak biletlerini hızlı rezervasyon sistemi ile anında alın. Tüm havayolları karşılaştırmalı seçenekler.',
    msg: 'Uçak bileti fiyat bilgisi alabilir miyim?'
  },
  {
    title: 'Gemi Bileti',
    icon: <Ship className="w-12 h-12 text-yellow-500" />,
    description: 'Kıbrıs deniz ulaşımında güvenilir rezervasyon. Güncel seferler ve hızlı biletleme desteği.',
    msg: 'Gemi bileti rezervasyonu yapmak istiyorum.'
  },
  {
    title: 'Araç Sigortası',
    icon: <ShieldCheck className="w-12 h-12 text-orange-400" />,
    description: 'Kıbrıs araç giriş sigortası ve seyahat sigortalarında hızlı poliçe düzenleme. Evrak beklemeden dijital teslim.',
    msg: 'Araç sigortası çıkartmak istiyorum.'
  }
];

export const FEATURES = [
  { title: '7/24 WhatsApp Destek', icon: <Headphones className="w-6 h-6" /> },
  { title: 'Dakikalar İçinde İşlem', icon: <Clock className="w-6 h-6" /> },
  { title: 'Resmi ve Güvenilir Hizmet', icon: <BadgeCheck className="w-6 h-6" /> },
  { title: 'Uygun Fiyat Garantisi', icon: <Wallet className="w-6 h-6" /> },
  { title: 'Dijital Evrak Teslim', icon: <CheckCircle className="w-6 h-6" /> },
  { title: 'Yerel Bölge Uzmanlığı', icon: <MapPin className="w-6 h-6" /> },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Ahmet Y.", comment: "5 dakikada sigortam hazırdı. Gerçekten çok profesyoneller.", rating: 5 },
  { id: 2, name: "Merve K.", comment: "Uçak biletinde en uygun fiyatı buldular, WhatsApp üzerinden her şeyi hallettik.", rating: 5 },
  { id: 3, name: "Caner T.", comment: "WhatsApp destekleri çok hızlı. Sorularıma anında yanıt aldım.", rating: 5 },
  { id: 4, name: "Selin B.", comment: "Hiç uğraşmadan tüm işlemler tamamlandı. Kıbrıs yolculuğum için vazgeçilmez bir adres.", rating: 5 },
];

export const FAQS: FAQItem[] = [
  { question: 'Araç sigortası kaç dakikada çıkar?', answer: 'Genellikle 5–10 dakika içinde poliçeniz hazırlanır.' },
  { question: 'Belgeleri nasıl alırım?', answer: 'Tüm belgeler WhatsApp üzerinden dijital olarak anında gönderilir.' },
  { question: 'Ödeme nasıl yapılır?', answer: 'Havale / EFT ve online güvenli ödeme seçeneklerimiz mevcuttur.' },
];
