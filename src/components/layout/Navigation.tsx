"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const models: { title: string; href: string; icon: string }[] = [
  {
    title: "Gemini",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__gemini.original-1.svg",
  },
  {
    title: "Gemma",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__gemma3.original-2.svg",
  },
  {
    title: "ShieldGemma",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__shieldgemma.original-3.svg",
  },
  {
    title: "Imagen",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__imagen.original-4.svg",
  },
  {
    title: "Lyria",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__lyria.original-5.svg",
  },
  {
    title: "Veo",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__veo.original-6.svg",
  },
  {
    title: "Project Astra",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__project-astra.original-7.svg",
  },
  {
    title: "Project Mariner",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__project-mariner_ejegAQ6.original-8.svg",
  },
  {
    title: "Gemini-Diffusion",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__models__gemini-diffusion_4IGj3Ru.original-9.svg",
  },
];

const science: { title: string; href: string; icon: string }[] = [
  {
    title: "AlphaFold",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphafold_UkWtR0H.original-10.svg",
  },
  {
    title: "AlphaGenome",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphagenome_a1X1kVa.original-11.svg",
  },
  {
    title: "AlphaMissense",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphamissense_sJf0mwU.original-12.svg",
  },
  {
    title: "AlphaProteo",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphaproteo_htbu1b1.original-13.svg",
  },
  {
    title: "WeatherNext",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__weathernext_SJJglez.original-14.svg",
  },
  {
    title: "WeatherLab",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__weatherlab_fKNRx9l.original-15.svg",
  },
  {
    title: "AlphaEvolve",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphaevolve_30TKL55.original-16.svg",
  },
  {
    title: "AlphaProof",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphaproof_YLV9lKU.original-17.svg",
  },
  {
    title: "AlphaGeometry",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphageometry_WQaStbH.original-18.svg",
  },
  {
    title: "GNOME",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__gnome_HZgMNDu.original-19.svg",
  },
  {
    title: "Fusion",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__fusion_9AxSBQK.original-20.svg",
  },
  {
    title: "AlphaQubit",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__alphaqubit_HCCumzL.original-21.svg",
  },
  {
    title: "SynthID",
    href: "#",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/9719ab1e-9cbc-463d-8d9e-7a29b5deffd9-deepmind-google/assets/images/nav__science__synthid_kAVuwWj.original-22.svg",
  },
];

const GoogleDeepMindLogo = () => (
  <svg
    width="168"
    height="24"
    viewBox="0 0 252 36"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M60.4893 23.6399V12.1199H70.7853C72.2493 12.1199 73.5753 12.3959 74.7633 12.9479C75.9513 13.4999 76.9233 14.2859 77.6793 15.3059C78.4353 16.3259 78.8133 17.5139 78.8133 18.8699C78.8133 20.2259 78.4353 21.4139 77.6793 22.4339C76.9233 23.4539 75.9513 24.2399 74.7633 24.7919C73.5753 25.3439 72.2493 25.6199 70.7853 25.6199H62.6493V23.6399H70.7853C71.7933 23.6399 72.6753 23.4539 73.4313 23.0819C74.2053 22.6919 74.8113 22.1459 75.2493 21.4439C75.6873 20.7419 75.9093 19.8719 75.9093 18.8339C75.9093 17.7959 75.6873 16.9259 75.2493 16.2239C74.8113 15.5219 74.2053 14.9759 73.4313 14.5859C72.6753 14.1779 71.7933 13.9859 70.7853 13.9859H62.6493V23.6399H60.4893Z" />
    <path d="M83.4385 25.8059C82.0465 25.8059 80.8225 25.3259 79.7665 24.3659C78.7105 23.4059 78.1825 22.1339 78.1825 20.5499V12.1199H80.3425V20.4539C80.3425 21.4079 80.5945 22.1819 81.1025 22.7759C81.6105 23.3699 82.3585 23.6699 83.3425 23.6699C84.3265 23.6699 85.0745 23.3699 85.5825 22.7759C86.0905 22.1819 86.3425 21.4079 86.3425 20.4539V12.1199H88.5025V20.5499C88.5025 22.1339 87.9745 23.4059 86.9185 24.3659C85.8625 25.3259 84.6385 25.8059 83.4385 25.8059Z" />
    <path d="M96.4896 25.6199C94.9416 25.6199 93.6336 25.1399 92.5656 24.1799C91.4976 23.2199 90.9636 21.9299 90.9636 20.3099V12.1199H93.1056V20.2379C93.1056 21.0239 93.2856 21.6779 93.6456 22.2059C94.0236 22.7159 94.4976 23.0819 95.0676 23.3039C95.6376 23.5259 96.2256 23.6399 96.8316 23.6399H97.2156V25.6199H96.4896Z" />
    <path d="M102.77 23.6399V12.1199H104.93V25.6199H103.13L103.01 24.1619C102.518 24.8159 101.884 25.2839 101.104 25.5659C100.342 25.8359 99.568 25.9619 98.782 25.9619C97.102 25.9619 95.806 25.4339 94.894 24.3779C93.982 23.3219 93.526 21.9059 93.526 20.1299C93.526 18.3539 93.982 16.9499 94.894 15.9179C95.806 14.8679 97.096 14.3459 98.764 14.3459C99.544 14.3459 100.312 14.4719 101.068 14.7239C101.824 14.9759 102.442 15.4259 102.922 16.0739L102.77 15.7619V12.1199H104.93V23.6399H102.77ZM101.05 16.8539C100.276 16.2779 99.568 15.9899 98.926 15.9899C98.056 15.9899 97.354 16.2899 96.814 16.8899C96.274 17.4899 95.998 18.4439 95.998 20.0819C95.998 21.7199 96.274 22.6859 96.814 23.2979C97.354 23.8919 98.056 24.1919 98.926 24.1919C99.568 24.1919 100.276 23.9039 101.05 23.3279V16.8539Z" />
    <path d="M12.9841 23.7533C14.0761 24.8153 15.4141 25.3433 16.9981 25.3433C18.6001 25.3433 19.9501 24.8153 21.0481 23.7533C22.1461 22.6913 22.6921 21.3653 22.6921 19.7753C22.6921 18.1853 22.1461 16.8593 21.0481 15.7973C19.9501 14.7353 18.6001 14.2073 16.9981 14.2073C15.4141 14.2073 14.0761 14.7353 12.9841 15.7973C11.8921 16.8593 11.3461 18.1853 11.3461 19.7753C11.3461 21.3653 11.8921 22.6913 12.9841 23.7533ZM14.7121 22.4153C14.0521 21.7553 13.7221 20.8493 13.7221 19.7753C13.7221 18.6833 14.0521 17.7833 14.7121 17.1353C15.3721 16.4873 16.1461 16.1573 17.0341 16.1573C17.9221 16.1573 18.6961 16.4873 19.3561 17.1353C20.0161 17.7833 20.3461 18.6833 20.3461 19.7753C20.3461 20.8493 20.0161 21.7553 19.3561 22.4153C18.6961 23.0753 17.9221 23.4053 17.0341 23.4053C16.1461 23.4053 15.3721 23.0753 14.7121 22.4153Z" />
    <path d="M26.292 25.1633V14.3993H28.272V17.1353L32.22 12H34.83L30.93 16.0313L35 25.1633H32.892L30.138 18.2393L28.272 20.2793V25.1633H26.292Z" />
    <path d="M43.075 25.3433C41.725 25.3433 40.591 24.9653 39.673 24.2093C38.755 23.4533 38.077 22.4633 37.639 21.2393L39.433 20.4833C39.721 21.2753 40.195 21.9053 40.855 22.3733C41.515 22.8413 42.235 23.0753 43.015 23.0753C44.203 23.0753 45.037 22.6853 45.517 21.9053C45.997 21.1253 46.237 20.1053 46.237 18.8453V18.1673C45.181 19.1273 43.915 19.6073 42.439 19.6073C40.663 19.6073 39.265 19.0433 38.245 17.9153C37.225 16.7873 36.715 15.3293 36.715 13.5413C36.715 11.7533 37.225 10.3133 38.245 9.22133C39.265 8.12933 40.663 7.58333 42.439 7.58333C43.915 7.58333 45.181 8.06333 46.237 9.02333V8.34533H48.217V18.8093C48.217 20.7353 47.749 22.3193 46.813 23.5613C45.895 24.7853 44.665 25.3433 43.075 25.3433ZM43.033 17.7113C43.837 17.7113 44.533 17.4353 45.121 16.8833C45.727 16.3313 46.027 15.5453 46.027 14.5253V13.5593C46.027 12.5993 45.727 11.8373 45.121 11.2733C44.533 10.6913 43.837 10.4093 43.033 10.4093C42.247 10.4093 41.569 10.6913 40.999 11.2733C40.429 11.8373 40.141 12.5993 40.141 13.5593C40.141 14.5193 40.429 15.2813 40.999 15.8453C41.569 16.4093 42.247 16.6853 43.033 16.6853V17.7113Z" />
    <path d="M57.6534 10.7459H50.5334V8.76587H57.6534V10.7459Z" />
    <path d="M129.569 13.9859V23.6399H127.409V13.9859H129.569Z" />
    <path d="M132.895 13.9859H135.055V25.6199H132.895V13.9859Z" />
    <path d="M141.059 25.8059C139.667 25.8059 138.443 25.3259 137.387 24.3659C136.331 23.4059 135.803 22.1339 135.803 20.5499V13.9859H137.963V20.4539C137.963 21.4079 138.215 22.1819 138.723 22.7759C139.231 23.3699 139.979 23.6699 140.963 23.6699C141.947 23.6699 142.695 23.3699 143.203 22.7759C143.711 22.1819 143.963 21.4079 143.963 20.4539V13.9859H146.123V20.5499C146.123 22.1339 145.595 23.4059 144.539 24.3659C143.483 25.3259 142.259 25.8059 141.059 25.8059Z" />
    <path d="M163.507 23.6399V13.9859H165.667V15.6899L165.787 17.0699C166.261 16.4219 166.885 15.9719 167.665 15.7199C168.445 15.4499 169.231 15.3179 170.023 15.3179C171.685 15.3179 172.975 15.8399 173.887 16.8899C174.799 17.9219 175.255 19.3259 175.255 21.0959C175.255 22.8659 174.799 24.2699 173.887 25.3199C172.975 26.3699 171.691 26.8919 170.035 26.8919C169.243 26.8919 168.463 26.7659 167.707 26.5139C166.951 26.2619 166.327 25.8119 165.847 25.1639L165.667 25.6199H163.627L163.507 23.6399ZM171.493 25.2419C172.135 25.2419 172.843 24.9539 173.617 24.3779V18.2099C172.843 17.6339 172.135 17.3459 171.493 17.3459C170.623 17.3459 169.921 17.6459 169.381 18.2459C168.841 18.8459 168.565 19.7999 168.565 21.4379C168.565 23.0759 168.841 24.0419 169.381 24.6539C169.921 25.2479 170.623 25.5419 171.493 25.5419V25.2419Z" />
    <path d="M178.686 13.9859H180.846V25.6199H178.686V13.9859Z" />
    <path d="M185.344 25.6199C183.916 25.6199 182.722 25.2119 181.762 24.4019C180.802 23.5919 180.322 22.5119 180.322 21.1619C180.322 19.7939 180.8 20.6879 181.762 19.8419L185.668 15.9359H188.308L183.508 20.7299C183.172 21.0659 183.004 21.3539 183.004 21.5939C183.004 21.8339 183.088 22.0319 183.256 22.1879C183.424 22.3439 183.628 22.4819 183.868 22.5959C184.108 22.7099 184.384 22.8119 184.696 22.8959C185.008 22.9799 185.284 23.0519 185.524 23.1059L185.344 25.6199Z" />
    <path d="M201.298 25.3433C199.948 25.3433 198.814 24.9653 197.896 24.2093C196.978 23.4533 196.3 22.4633 195.862 21.2393L197.656 20.4833C197.944 21.2753 198.418 21.9053 199.078 22.3733C199.738 22.8413 200.458 23.0753 201.238 23.0753C202.426 23.0753 203.26 22.6853 203.74 21.9053C204.22 21.1253 204.46 20.1053 204.46 18.8453V18.1673C203.404 19.1273 202.138 19.6073 200.662 19.6073C198.886 19.6073 197.488 19.0433 196.468 17.9153C195.448 16.7873 194.938 15.3293 194.938 13.5413C194.938 11.7533 195.448 10.3133 196.468 9.22133C197.488 8.12933 198.886 7.58333 200.662 7.58333C202.138 7.58333 203.404 8.06333 204.46 9.02333V8.34533H206.44V18.8093C206.44 20.7353 205.972 22.3193 205.036 23.5613C204.118 24.7853 202.888 25.3433 201.298 25.3433ZM201.256 17.7113C202.06 17.7113 202.756 17.4353 203.344 16.8833C203.95 16.3313 204.25 15.5453 204.25 14.5253V13.5593C204.25 12.5993 203.95 11.8373 203.344 11.2733C202.756 10.6913 202.06 10.4093 201.256 10.4093C200.47 10.4093 199.792 10.6913 199.222 11.2733C198.652 11.8373 198.364 12.5993 198.364 13.5593C198.364 14.5193 198.652 15.2813 199.222 15.8453C199.792 16.4093 200.47 16.6853 201.256 16.6853V17.7113Z" />
    <path d="M211.517 8.76587V25.6199H209.357V8.76587H211.517Z" />
    <path d="M219.869 25.3433C218.455 25.3433 217.295 24.8753 216.389 23.9393C215.483 22.9853 215.027 21.7253 215.027 20.1593C215.027 18.5753 215.483 17.2613 216.389 16.2173C217.295 15.1733 218.443 14.6513 219.835 14.6513C221.755 14.6513 223.105 15.5453 223.885 17.3333L221.947 18.1133C221.491 17.1533 220.855 16.6733 220.039 16.6733C219.235 16.6733 218.557 16.9493 218.005 17.5013C217.453 18.0533 217.177 18.9133 217.177 20.0813C217.177 21.2493 217.453 22.1093 218.005 22.6613C218.557 23.2133 219.235 23.4893 220.039 23.4893C220.855 23.4893 221.491 23.0033 221.947 22.0313L223.885 22.8113C223.105 24.5993 221.755 25.3433 219.869 25.3433Z" />
    <path d="M123.011 11.2379C121.919 10.1759 120.581 9.64787 119.015 9.64787C118.271 9.64787 117.551 9.77387 116.855 10.0259C116.159 10.2779 115.511 10.6679 114.911 11.1959L113.831 10.1159L112.391 11.5559L113.471 12.6359C112.961 13.2539 112.583 13.9139 112.331 14.6159C112.079 15.3179 111.953 16.0379 111.953 16.7759C111.953 18.3599 112.481 19.6979 113.543 20.7899C114.605 21.8639 115.931 22.3979 117.515 22.3979C118.259 22.3979 118.979 22.2719 119.675 22.0199C120.371 21.7679 121.019 21.3779 121.619 20.8499L122.699 21.9299L124.139 20.4899L123.059 19.4099C123.551 18.7919 123.929 18.1319 124.181 17.4299C124.433 16.7279 124.565 16.0079 124.565 15.2699C124.565 13.6859 124.085 12.3479 123.011 11.2379ZM119.285 19.4699C118.625 20.1299 117.851 20.4599 116.963 20.4599C116.075 20.4599 115.301 20.1299 114.641 19.4699C113.981 18.8099 113.651 17.9039 113.651 16.8299C113.651 15.7379 113.981 14.8379 114.641 14.1899C115.301 13.5299 116.075 13.1999 116.963 13.1999C117.851 13.1999 118.625 13.5299 119.285 14.1899C119.945 14.8379 120.275 15.7379 120.275 16.8299C120.275 17.9039 119.945 18.8099 119.285 19.4699Z" />
    <path d="M158.453 23.3213C159.209 24.0593 160.109 24.4253 161.153 24.4253C161.897 24.4253 162.581 24.2693 163.205 23.9573C163.829 23.6453 164.321 23.2373 164.681 22.7333L162.905 21.8093C162.671 22.1453 162.365 22.3853 161.987 22.5293C161.609 22.6733 161.213 22.7453 160.799 22.7453C160.037 22.7453 159.395 22.4273 158.873 21.7913C158.351 21.1553 158.087 20.3033 158.087 19.2353L158.087 18.6353C156.407 19.8593 154.673 20.1353 152.885 19.4633L152.261 17.5793C154.163 18.1553 155.825 17.6513 156.989 16.3193C157.565 15.6593 157.925 14.8853 158.069 14.0033L159.953 14.7773C159.791 15.5333 159.425 16.1453 158.855 16.6133C158.285 17.0813 157.643 17.3753 156.929 17.4953C157.757 18.2333 158.477 18.7313 159.089 18.9893C159.701 19.2473 160.277 19.4273 160.817 19.5293L163.781 14.0033H166.301L161.633 22.5533C160.991 23.5133 160.331 24.1613 159.653 24.5033C158.975 24.8453 158.321 24.8933 157.691 24.6413L158.453 23.3213Z" />
    <path d="M192.659 10.7459H188.753V8.76587H192.659V10.7459Z" />
    <path d="M228.461 25.1633V14.3993H230.441V16.2173L234.335 12H236.429L232.025 16.7153L232.511 17.5193C233.153 16.5593 233.957 16.0793 234.923 16.0793C235.631 16.0793 236.219 16.2773 236.687 16.6733C237.155 17.0693 237.389 17.6213 237.389 18.3293C237.389 19.0373 237.155 19.5893 236.687 19.9853C236.219 20.3813 235.631 20.5793 234.923 20.5793C233.957 20.5793 233.153 20.0993 232.511 19.1393L232.025 18.3353L227.051 25.1633H228.461ZM234.455 18.3293C234.455 18.0053 234.563 17.7533 234.779 17.5733C234.995 17.3933 235.253 17.2973 235.553 17.2973C235.853 17.2973 236.105 17.3933 236.309 17.5733C236.513 17.7533 236.615 18.0053 236.615 18.3293C236.615 18.6533 236.513 18.9053 236.309 19.0853C236.105 19.2653 235.853 19.3613 235.553 19.3613C235.253 19.3613 234.995 19.2653 234.779 19.0853C234.563 18.9053 234.455 18.6533 234.455 18.3293Z" />
    <path d="M245.54 22.4153C244.88 21.7553 244.55 20.8493 244.55 19.7753C244.55 18.6833 244.88 17.7833 245.54 17.1353C246.2 16.4873 246.974 16.1573 247.862 16.1573C248.75 16.1573 249.524 16.4873 250.184 17.1353C250.844 17.7833 251.174 18.6833 251.174 19.7753C251.174 20.8493 250.844 21.7553 250.184 22.4153C249.524 23.0753 248.75 23.4053 247.862 23.4053C246.974 23.4053 246.2 23.0753 245.54 22.4153ZM241.812 23.7533C242.904 24.8153 244.242 25.3433 245.826 25.3433C247.428 25.3433 248.778 24.8153 249.876 23.7533C250.974 22.6913 251.52 21.3653 251.52 19.7753C251.52 18.1853 250.974 16.8593 249.876 15.7973C248.778 14.7353 247.428 14.2073 245.826 14.2073C244.242 14.2073 242.904 14.7353 241.812 15.7973C240.72 16.8593 240.174 18.1853 240.174 19.7753C240.174 21.3653 240.72 22.6913 241.812 23.7533Z" />
    <path d="M11.6667 0L0 19.8333H23.3333L11.6667 0Z" />
  </svg>
);

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navigation backdrop-blur-sm bg-opacity-80">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center">
            <GoogleDeepMindLogo />
          </Link>
          <div className="hidden lg:block">
            <DesktopNav />
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <Button
            variant="outline"
            className="rounded-full border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10"
          >
            Build with Gemini
          </Button>
          <Button className="rounded-full bg-white text-black hover:bg-gray-200">
            Try Gemini
          </Button>
        </div>

        <div className="lg:hidden">
          <MobileNav
            isOpen={isMobileMenuOpen}
            setIsOpen={setIsMobileMenuOpen}
          />
        </div>
      </div>
    </header>
  );
}

const DesktopNav = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger className="bg-transparent text-text-secondary hover:text-text-primary focus:text-text-primary">
          Models
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid w-[400px] grid-cols-2 gap-3 p-4 md:w-[600px] lg:w-[700px]">
            {models.map((component) => (
              <ListItem
                key={component.title}
                title={component.title}
                href={component.href}
                icon={component.icon}
              />
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger className="bg-transparent text-text-secondary hover:text-text-primary focus:text-text-primary">
          Science
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid w-[400px] grid-cols-3 gap-3 p-4 md:w-[600px] lg:w-[850px]">
            {science.map((component) => (
              <ListItem
                key={component.title}
                title={component.title}
                href={component.href}
                icon={component.icon}
              />
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);

const MobileNav = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) => (
  <Sheet open={isOpen} onOpenChange={setIsOpen}>
    <SheetTrigger asChild>
      <Button variant="ghost" size="icon">
        <Menu className="h-5 w-5" />
        <span className="sr-only">Open Menu</span>
      </Button>
    </SheetTrigger>
    <SheetContent
      side="right"
      className="w-full bg-navigation border-l-0 text-white"
    >
      <div className="flex justify-between items-center mb-8">
        <Link href="/" onClick={() => setIsOpen(false)}>
          <GoogleDeepMindLogo />
        </Link>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <X className="h-5 w-5" />
            <span className="sr-only">Close Menu</span>
          </Button>
        </SheetTrigger>
      </div>

      <div className="flex flex-col h-full">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="models" className="border-b border-white/20">
            <AccordionTrigger className="py-4 text-lg font-normal">
              Models
            </AccordionTrigger>
            <AccordionContent>
              <ul className="grid grid-cols-2 gap-4 pt-2 pb-4">
                {models.map((component) => (
                  <li key={component.title}>
                    <Link
                      href={component.href}
                      className="flex items-center gap-3 hover:text-gray-300"
                      onClick={() => setIsOpen(false)}
                    >
                      <Image
                        src={component.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="filter invert"
                      />
                      <span className="text-sm">{component.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="science" className="border-b border-white/20">
            <AccordionTrigger className="py-4 text-lg font-normal">
              Science
            </AccordionTrigger>
            <AccordionContent>
              <ul className="grid grid-cols-2 gap-4 pt-2 pb-4">
                {science.map((component) => (
                  <li key={component.title}>
                    <Link
                      href={component.href}
                      className="flex items-center gap-3 hover:text-gray-300"
                      onClick={() => setIsOpen(false)}
                    >
                      <Image
                        src={component.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="filter invert"
                      />
                      <span className="text-sm">{component.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mt-auto flex flex-col gap-4 pb-8">
          <Button
            variant="outline"
            className="w-full rounded-full border-white/50 bg-transparent text-white hover:border-white hover:bg-white/10"
            onClick={() => setIsOpen(false)}
          >
            Build with Gemini
          </Button>
          <Button
            className="w-full rounded-full bg-white text-black hover:bg-gray-200"
            onClick={() => setIsOpen(false)}
          >
            Try Gemini
          </Button>
        </div>
      </div>
    </SheetContent>
  </Sheet>
);

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon: string }
>(({ className, title, children, icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "group flex select-none items-center gap-4 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/10 focus:bg-white/10 ",
            className
          )}
          {...props}
        >
          <Image
            src={icon}
            alt=""
            width={24}
            height={24}
            className="filter invert group-hover:brightness-200 transition-all"
          />
          <div className="text-sm font-medium leading-snug text-white">
            {title}
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
