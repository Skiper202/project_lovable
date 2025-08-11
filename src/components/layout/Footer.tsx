"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

const socialLinks = [
  { href: 'https://x.com/GoogleDeepMind', src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__x.2e16d0ba.fill-128x128-37.svg?', alt: 'X' },
  { href: 'https://www.instagram.com/googledeepmind/', src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__instagram.2e16d0ba.fill-128x128-38.svg?', alt: 'Instagram' },
  { href: 'https://www.youtube.com/@GoogleDeepMind', src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__youtube.2e16d0ba.fill-128x128-39.svg?', alt: 'YouTube' },
  { href: 'https://www.linkedin.com/company/googledeepmind', src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__linkedin.2e16d0ba.fill-128x128-40.svg?', alt: 'LinkedIn' },
  { href: 'https://github.com/google-deepmind', src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__github.2e16d0ba.fill-128x128-41.svg?', alt: 'GitHub' },
];

const modelLinks = [
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__models__gemini_E2u0TLf.original-42.svg?', name: 'Gemini' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__models__gemma.original-43.svg?', name: 'Gemma' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__models__veo_1p858JY.original-44.svg?', name: 'Veo' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__models__imagen_TXP9vCl.original-45.svg?', name: 'Imagen' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__models__lyria_Z68iFoi.original-46.svg?', name: 'Lyria' },
];

const scienceLinks = [
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__science__alphafold_kjHV9lu.original-47.svg?', name: 'AlphaFold' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__science__synthid.original-48.svg?', name: 'SynthID' },
  { href: '#', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/svgs/footer__science__weathernext_lDQn5i4.original-49.svg?', name: 'WeatherNext' },
];

const learnMoreLinks = [
  { href: '#', name: 'About' },
  { href: '#', name: 'News' },
  { href: '#', name: 'Careers' },
  { href: '#', name: 'Research' },
  { href: '#', name: 'Responsibility & Safety' },
];

const legalLinks = [
  { href: '#', name: 'About Google' },
  { href: '#', name: 'Google products' },
  { href: '#', name: 'Privacy' },
  { href: '#', name: 'Terms' },
];

const GoogleDeepMindLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="227" height="26" viewBox="0 0 227 26" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M8.13637 13.0016C8.13637 12.0229 8.27181 11.0825 8.52834 10.1804L2.09459 5.56708C0.793739 7.74953 0.125 10.288 0.125 13.0016C0.125 15.7152 0.793739 18.2536 2.09459 20.4361L8.52834 15.8227C8.27181 14.9206 8.13637 13.9802 8.13637 13.0016Z" fill="currentColor"></path>
        <path d="M17.4768 10.8752C18.667 8.78471 20.3347 7.00188 22.3168 5.68819L15.9392 1.1311C13.626 2.82229 11.6917 4.90442 10.2743 7.27318L16.4891 11.6679C16.8329 11.4114 17.1581 11.1457 17.4768 10.8752Z" fill="currentColor"></path>
        <path d="M22.3151 20.315C20.3329 21.6287 18.6653 23.4115 17.4751 25.502L11.2585 21.109C12.4488 22.1354 13.7915 22.9557 15.2443 23.5282L15.9374 24.8715C13.6243 23.1803 11.6899 21.1001 10.2726 18.7313L3.8388 24.1866C5.51737 25.404 7.42068 26.29 9.47958 26.7909V26.875H9.59603V19.9845H16.4891V26.875H16.6055V26.7871C18.7753 26.1793 20.7381 25.071 22.4093 23.5936L15.2443 18.6728C15.9048 18.9904 16.6055 19.3364 17.3175 19.6732L22.3151 20.315Z" fill="currentColor"></path><path d="M24.875 13.0016C24.875 10.8248 24.2343 8.76686 23.1091 7.02967L16.6316 11.758C17.0678 12.1472 17.4368 12.5688 17.7288 13.0108H24.875V13.0016Z" fill="currentColor"></path>
        <path d="M117.893 17.8105V9.41846H119.57V17.8105H117.893Z" fill="currentColor"></path>
        <path d="M125.138 18V9.41846H129.563V11.0889H126.815V12.8711H129.18V14.5039H126.815V16.3281H129.582V18H125.138Z" fill="currentColor"></path>
        <path d="M133.585 18V9.41846H135.262V16.3281H138.895V18H133.585Z" fill="currentColor"></path>
        <path d="M141.677 18V9.41846H143.354V18H141.677Z" fill="currentColor"></path>
        <path d="M146.619 18V9.41846H151.789V11.0889H148.296V12.9473H151.291V14.4668H148.296V16.3281H151.827V18H146.619Z" fill="currentColor"></path>
        <path d="M156.417 14.7168C156.552 15.3672 156.963 15.8203 157.65 15.8203C158.337 15.8203 158.748 15.3672 158.748 14.7168V9.41846H160.425V14.8906C160.425 16.1191 159.957 16.9629 158.98 16.9629C158.175 16.9629 157.568 16.5859 157.293 15.8574H157.255V16.8125H155.679V9.41846H157.356V14.7168H156.417Z" fill="currentColor"></path>
        <path d="M72.043 14.0703C72.043 15.8828 70.6279 17.2031 68.8779 17.2031C67.1465 17.2031 65.7314 15.8828 65.7314 14.0703C65.7314 12.2578 67.1465 10.9375 68.8779 10.9375C70.6279 10.9375 72.043 12.2578 72.043 14.0703ZM70.3662 14.0703C70.3662 12.9805 69.7217 12.2207 68.8779 12.2207C68.0342 12.2207 67.4199 12.9805 67.4199 14.0703C67.4199 15.1416 68.0342 15.9199 68.8779 15.9199C69.7217 15.9199 70.3662 15.1416 70.3662 14.0703Z" fill="currentColor"></path>
        <path d="M78.6807 16.998H77.0039V11.1484H77.0039L75.3467 13.0566L74.2021 12.0645L77.29 9.41846H78.6807V16.998Z" fill="currentColor"></path>
        <path d="M84.4561 17.2031C82.4932 17.2031 80.9922 15.7539 80.9922 13.5684V9.41846H82.669V13.5684C82.669 14.9648 83.4151 15.9199 84.4561 15.9199C85.4971 15.9199 86.2432 14.9648 86.2432 13.5684V9.41846H87.9199V13.5684C87.9199 15.7539 86.4189 17.2031 84.4561 17.2031Z" fill="currentColor"></path>
        <path d="M163.635 18H161.958V9.41846H163.635V18Z" fill="currentColor"></path>
        <path d="M169.176 18H167.5V9.41846H169.176V12.7207H169.176L171.748 9.41846H173.652L170.607 13.1113L173.746 18H171.823L169.914 14.541L169.176 15.4199V18Z" fill="currentColor"></path>
        <path d="M91.8213 11.0889V9.41846H96.9092V11.0889H91.8213Z" fill="currentColor"></path>
        <path d="M100.864 16.998H99.1875V9.41846H104.922V11.0889H100.864V12.623H104.539V14.293H100.864V16.998Z" fill="currentColor"></path>
        <path d="M109.13 17.2031C107.545 17.2031 106.392 16.5117 105.815 15.5391L107.271 14.7793C107.564 15.3486 108.18 15.9199 109.073 15.9199C109.809 15.9199 110.395 15.5391 110.395 14.9277C110.395 14.3584 109.917 14.0703 109.055 13.791C107.965 13.4355 107.02 12.8262 107.02 11.6621C107.02 10.4512 108.061 9.63477 109.324 9.63477C110.365 9.63477 111.111 10.123 111.512 10.9375L110.116 11.6738C109.841 11.2383 109.43 10.9375 109.016 10.9375C108.741 10.9375 108.33 11.0889 108.33 11.5508C108.33 12.0127 108.722 12.2578 109.43 12.4844C110.519 12.8262 111.722 13.3232 111.722 14.7227C111.722 16.1484 110.651 17.2031 109.13 17.2031Z" fill="currentColor"></path>
        <path d="M48.7842 16.998H47.1074V11.1484H47.1074L45.4502 13.0566L44.3057 12.0645L47.3936 9.41846H48.7842V16.998Z" fill="currentColor"></path>
        <path d="M54.5596 17.2031C52.5967 17.2031 51.0957 15.7539 51.0957 13.5684V9.41846H52.7725V13.5684C52.7725 14.9648 53.5186 15.9199 54.5596 15.9199C55.6006 15.9199 56.3467 14.9648 56.3467 13.5684V9.41846H58.0234V13.5684C58.0234 15.7539 56.5225 17.2031 54.5596 17.2031Z" fill="currentColor"></path>
        <path d="M63.3086 9.41846H61.6318V16.998H63.3086V12.9102L64.4443 11.8838L63.3086 9.41846ZM63.3086 11.6602V9.41846L64.4443 11.8838L63.3086 11.6602Z" fill="currentColor"></path>
        <path d="M225.215 11.0889H220.127V9.41846H226.892V11.0889H221.756V18H220.127V11.0889Z" fill="currentColor"></path>
        <path d="M216.591 14.7168C216.726 15.3672 217.137 15.8203 217.824 15.8203C218.511 15.8203 218.922 15.3672 218.922 14.7168V9.41846H220.6V14.8906C220.6 16.1191 220.131 16.9629 219.155 16.9629C218.35 16.9629 217.742 16.5859 217.467 15.8574H217.429V16.8125H215.854V9.41846H217.53V14.7168H216.591Z" fill="currentColor"></path>
        <path d="M211.599 9.41846V18H209.922V12.7207L206.918 18H205.281L208.267 12.7578L205.05 9.41846H206.918L209.113 11.8887H209.132L210.732 9.41846H211.599Z" fill="currentColor"></path>
        <path d="M201.275 18V9.41846H202.952V18H201.275Z" fill="currentColor"></path>
        <path d="M197.689 18V9.41846H199.366V16.3281H202.915V18H197.689Z" fill="currentColor"></path>
        <path d="M193.305 17.2031C191.719 17.2031 190.567 16.5117 189.99 15.5391L191.445 14.7793C191.739 15.3486 192.354 15.9199 193.247 15.9199C193.983 15.9199 194.569 15.5391 194.569 14.9277C194.569 14.3584 194.091 14.0703 193.229 13.791C192.139 13.4355 191.194 12.8262 191.194 11.6621C191.194 10.4512 192.235 9.63477 193.498 9.63477C194.539 9.63477 195.285 10.123 195.686 10.9375L194.29 11.6738C194.015 11.2383 193.604 10.9375 193.19 10.9375C192.915 10.9375 192.504 11.0889 192.504 11.5508C192.504 12.0127 192.896 12.2578 193.604 12.4844C194.693 12.8262 195.896 13.3232 195.896 14.7227C195.896 16.1484 194.825 17.2031 193.305 17.2031Z" fill="currentColor"></path>
        <path d="M185.748 18V9.41846H187.425V18H185.748Z" fill="currentColor"></path>
        <path d="M182.256 18H177.371V9.41846H182.256V11.0889H179.05V12.8525H181.857V14.4854H179.05V16.3281H182.256V18Z" fill="currentColor"></path>
        <path d="M41.7773 17.1699C40.6709 17.1699 39.8086 16.7588 39.1943 15.9893V16.998H37.5176V9.41846H39.1943V12.9287C39.6914 12.1963 40.5156 11.8301 41.3418 11.8301C43.207 11.8301 44.5127 13.1113 44.5127 14.9961C44.5127 16.8994 43.1514 17.1699 41.7773 17.1699ZM41.4424 13.0654C40.5615 13.0654 39.9541 13.6816 39.9541 14.543C39.9541 15.4229 40.5615 16.0391 41.4424 16.0391C42.3418 16.0391 42.9277 15.4229 42.9277 14.543C42.9277 13.6816 42.3223 13.0654 41.4424 13.0654Z" fill="currentColor"></path>
        <path d="M29.6961 17.1699C28.5897 17.1699 27.7274 16.7588 27.1131 15.9893V16.998H25.4363V0.625H27.1131V12.9287C27.6102 12.1963 28.4344 11.8301 29.2606 11.8301C31.1258 11.8301 32.4315 13.1113 32.4315 14.9961C32.4315 16.8994 31.0701 17.1699 29.6961 17.1699ZM29.3611 13.0654C28.4803 13.0654 27.8729 13.6816 27.8729 14.543C27.8729 15.4229 28.4803 16.0391 29.3611 16.0391C30.2606 16.0391 30.8465 15.4229 30.8465 14.543C30.8465 13.6816 30.2411 13.0654 29.3611 13.0654Z" fill="currentColor"></path>
    </svg>
)

const GoogleLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg height="21" viewBox="0 0 63 21" {...props}>
        <path d="M12.942 16.634c-1.637 0-3.13-.616-4.298-1.849-1.22-1.22-1.865-2.784-1.865-4.597 0-1.83 .645-3.393 1.865-4.614 1.168-1.238 2.66-1.865 4.298-1.865 1.708 0 3.164.616 4.316 1.848l-1.742 1.688c-.747-.713-1.637-1.07-2.678-1.07-1.12 0-2.088.39-2.904 1.168-.816.764-1.238 1.729-1.238 2.88 0 1.168.422 2.135 1.238 2.88.816.765 1.784 1.15 2.904 1.15 1.39 0 2.483-.51 3.278-1.53l1.795 1.053c-.615 1.053-1.528 1.83-2.61 2.33-1.082.482-2.27.73-3.562.73Zm11.39-1.564V4.088h2.07v12.548h-2.07Zm5.183-12.548v12.548h-2.07V4.088h2.07Zm8.344 1.15c.983 0 1.76.32 2.33 1.002v-.85h1.93v11.395h-2.07v-5.078c0-1.424-.45-2.45-1.34-3.08-.89-.63-2-.95-3.33-.95-1.373 0-2.483.45-3.33 1.34-.848.89-1.27 2.055-1.27 3.483s.422 2.593 1.27 3.483c.847.89 1.957 1.34 3.33 1.34 1.58 0 2.842-.483 3.77-1.458l1.794 1.205c-1.338 1.58-3.142 2.37-5.41 2.37-2.088 0-3.885-.73-5.378-2.19-1.493-1.46-2.24-3.376-2.24-5.748s.747-4.288 2.24-5.748c1.493-1.46 3.29-2.19 5.378-2.19Zm13.968 11.395c-1.424 0-2.63-.45-3.63-1.357-1-.907-1.513-2.055-1.513-3.414 0-1.442.528-2.61 1.58-3.518 1.053-.908 2.256-1.358 3.596-1.358s2.465.45 3.483 1.358c1.018.907 1.53 2.076 1.53 3.518 0 1.357-.512 2.505-1.53 3.414-1.018.907-2.17 1.357-3.416 1.357Zm0-1.928c.747 0 1.39-.24 1.93-.73.54-.483.8-1.15.8-1.99s-.26-1.508-.8-1.99c-.54-.484-1.183-.73-1.93-.73s-1.39.246-1.93.73c-.54.482-.816 1.15-.816 1.99s.276 1.507.816 1.99c.54.483 1.183.73 1.93.73Zm8.416-9.467h2.07v1.76h.064c.338-.63.88-1.11 1.62-1.442.74-.32 1.545-.484 2.405-.484 1.637 0 2.922.557 3.852 1.67V4.088h2.07v8.94c0 2.22-.678 3.91-2.035 5.078-1.358 1.168-3.08 1.76-5.165 1.76-1.39 0-2.66-.37-3.8-1.118-1.14-.748-1.71-1.8-1.71-3.164 0-1.285.528-2.34 1.58-3.164.983-.806 2.24-1.206 3.753-1.206-.983 0-1.8-.29-2.45-.88-.646-.572-.968-1.34-.968-2.288Zm3.835 8.077c.816 0 1.513-.277 2.088-.833.575-.557.865-1.285.865-2.19V11.2c-.83.83-1.895 1.252-3.194 1.252-1.357 0-2.435-.45-3.24-1.358-.806-.907-1.206-2.04-1.206-3.398 0-1.39.434-2.546 1.3-3.468.865-.922 1.964-1.372 3.29-1.372 1.605 0 2.922.51 3.964 1.53l-1.357 1.547c-.68-.68-1.424-1.02-2.24-1.02-.616 0-1.14.222-1.58.66-.435.453-.646 1.002-.646 1.67 0 .616.223 1.134.663 1.547.453.414 1.037.63 1.742.63.984 0 1.83-.355 2.545-1.053V9.673h-3.416V7.84h5.474v8.432c0 1.53-.512 2.768-1.53 3.708-1.018.94-2.387 1.41-4.092 1.41-1.742 0-3.21-.588-4.38-1.76Z" 
        fill="currentColor"></path>
    </svg>
)

export default function Footer() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <footer className="bg-black text-white border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 py-20 lg:px-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 mb-16">
          <Link href="/">
              <GoogleDeepMindLogo className="text-white" />
          </Link>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a key={link.alt} href={link.href} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <Image src={link.src} alt={link.alt} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr,1fr,1fr,1.5fr] gap-x-8 gap-y-12">
            <div>
                <ul className="space-y-4">
                    {modelLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-base">
                                <Image src={link.icon} alt={`${link.name} logo`} width={20} height={20} className="invert brightness-75 group-hover:brightness-100 transition-all"/>
                                <span>{link.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <ul className="space-y-4">
                    {scienceLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-base">
                                <Image src={link.icon} alt={`${link.name} logo`} width={20} height={20} className="invert brightness-75 group-hover:brightness-100 transition-all"/>
                                <span>{link.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-sm font-medium mb-5 text-white">Learn more</h3>
                <ul className="space-y-4">
                    {learnMoreLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className="text-zinc-400 hover:text-white transition-colors text-base">
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3 className="text-sm font-medium mb-5 text-white">Sign up for updates on our latest innovations</h3>
                <div className="space-y-5">
                    <label htmlFor="terms" className="flex items-start gap-3 cursor-pointer text-xs text-zinc-400">
                        <div className="relative flex items-center mt-0.5">
                            <input id="terms" type="checkbox" checked={isChecked} onChange={() => setIsChecked(!isChecked)} className="appearance-none h-4 w-4 border border-zinc-600 rounded-sm bg-transparent checked:bg-zinc-600 transition-colors" />
                            {isChecked && <Check className="absolute left-0.5 top-0.5 h-3 w-3 text-white pointer-events-none" />}
                        </div>
                        <span className="flex-1">
                                I accept Google's Terms and Conditions and acknowledge that my information will be used in accordance with <Link href="#" className="underline hover:text-white">Google's Privacy Policy</Link>.
                        </span>
                    </label>
                    <button disabled={!isChecked} className="w-full flex justify-end items-center bg-zinc-800 text-zinc-400 px-4 py-3.5 rounded-full text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors">
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>

        <hr className="border-t border-zinc-800 my-12" />

        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-6">
                <GoogleLogo className="text-white h-5 w-auto" />
                <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {legalLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                            {link.name}
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
      </div>
    </footer>
  );
}