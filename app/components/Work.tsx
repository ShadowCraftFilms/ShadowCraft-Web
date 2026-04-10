'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { useState, useRef, Fragment } from 'react';
import workfromhillsImage from '../images/web-shows/Workfromhills-Cover.webp';
import ninetelevenImage from '../images/web-shows/911GauravArora-cover.webp';
import boyshostelImage from '../images/web-shows/Boyshostel-cover.webp';

export function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Web Shows');

  const categories = ['Web Shows', 'Music Videos', 'Fiction', 'Verticals', 'ADS'];

  const projectsData: Record<string, any[]> = {
    'Web Shows': [
      {
        title: 'Work from hills',
        category: 'zee5 / Hasley India',
        description: 'Series of 6 Ep.',
        link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFWNE5RqogLngPDUmF3ZTH&si=kuz7d4HausKuxZXB',
        image: workfromhillsImage,
        isStatic: true,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Dhruv Taara',
        category: 'To Do originals',
        description: '',
        link: 'https://youtube.com/playlist?list=PL85Emobn7q2ymwEAsGaQO7wdPTfQkoF_o&si=bdeDrQbYWNI7CK6T',
        image: '/images/WebShows/dhruvTara.webp',
        aspectRatio: 'aspect-video',
      },
      {
        title: '9/11',
        category: 'Gaurav Arora',
        description: 'Series of 5 Ep.',
        link: 'https://youtube.com/playlist?list=PLLvDfpMhGw420ax8Z432vHtiI2fEW191O&si=SmY5_AjO5DCTuNFr',
        image: ninetelevenImage,
        isStatic: true,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Boys hostel',
        category: 'Hasley india',
        description: 'Series of 6 Ep.',
        link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFQS_Q8S7rkZpAbLInrzKd&si=munpAgwvQuYR9MpF',
        image: boyshostelImage,
        isStatic: true,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Side by side',
        category: 'Hasley india',
        description: 'Series of 5 Ep.',
        link: 'https://youtu.be/J_8EzN47rz8?si=DAfVzcAKms6bbQu7',
        image: 'https://i.ytimg.com/vi/J_8EzN47rz8/hqdefault.jpg',
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Dating College Junior',
        category: 'Hasley India',
        description: 'Season 2',
        link: 'https://youtu.be/a-3vS7oZ-lI?si=BdeeR7xYkpUsEqJ5',
        image: 'https://i.ytimg.com/vi/a-3vS7oZ-lI/maxresdefault.jpg',
        aspectRatio: 'aspect-video',
      }
    ],
    'Music Videos': [
      { title: 'Aditya Rikhari – Paaro', category: 'Music', link: 'https://youtu.be/DxsDekHDKXo', image: 'https://i.ytimg.com/vi/DxsDekHDKXo/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings – Woh Tum Ho', category: 'Music', link: 'https://youtu.be/o_2zUNUdzNs', image: 'https://i.ytimg.com/vi/o_2zUNUdzNs/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Main Na Jaanu Kyun', category: 'Music', link: 'https://youtu.be/eEGvx1kaw4Q', image: 'https://i.ytimg.com/vi/eEGvx1kaw4Q/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Humdum', category: 'Music', link: 'https://youtu.be/HEGQOuo66jY', image: 'https://i.ytimg.com/vi/HEGQOuo66jY/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Chai Aur Tum | MC SQUARE', category: 'Music', link: 'https://youtu.be/jhO8rOtIBUM', image: 'https://i.ytimg.com/vi/jhO8rOtIBUM/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Elvish Yadav – Meter Khench Ke', category: 'Music', link: 'https://youtu.be/CRL-kbzVCjw', image: 'https://i.ytimg.com/vi/CRL-kbzVCjw/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Teri Yaad', category: 'Music', link: 'https://youtu.be/R-sh3kfdHQ4', image: 'https://i.ytimg.com/vi/R-sh3kfdHQ4/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings Lounge – Sufiyana Sham', category: 'Music', link: 'https://youtu.be/VlyLyBqNvVE', image: 'https://i.ytimg.com/vi/VlyLyBqNvVE/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings Lounge – Sufiyana Sham 2', category: 'Music', link: 'https://youtu.be/XKwXKA4RQuU?si=80PywGZz7Y6wZlxf ', image: 'https://i.ytimg.com/vi/XKwXKA4RQuU/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Tinka', category: 'Music', link: 'https://youtu.be/w8C156-2W8c?si=_6fZkviaOsv1sIB3 ', image: 'https://i.ytimg.com/vi/w8C156-2W8c/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Rap Ka Mausam – Raga', category: 'Music', link: 'https://youtu.be/YDQQpC6zC4o?si=c1tXot-T48PK78v7 ', image: 'https://i.ytimg.com/vi/YDQQpC6zC4o/hqdefault.jpg', aspectRatio: 'aspect-video' },
    ],
    'Fiction': [
      { title: 'Checkmate', category: 'Harsh beniwal', link: 'https://youtu.be/NlwVW-_LPBs?si=uE39L9NvrvkuIMPG', image: 'https://i.ytimg.com/vi/NlwVW-_LPBs/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Outlast short film', category: 'Badge 99', link: 'https://youtu.be/mNskHRBjvHw?si=z2B1ZMKssUVyc38d', image: 'https://i.ytimg.com/vi/mNskHRBjvHw/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Mera junior', category: 'Amit bhadana', link: 'https://youtu.be/YTRC7Ym7z1w?si=a2fh8C780F2tVa9D', image: 'https://i.ytimg.com/vi/YTRC7Ym7z1w/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Phir Wahi Raat', category: 'Purav Jha', link: 'https://youtu.be/rYlNYeGT-RE?si=QjZSA8DFqNmnp6l2 ', image: 'https://i.ytimg.com/vi/rYlNYeGT-RE/maxresdefault.jpg', aspectRatio: 'aspect-video' },
    ],
    'Verticals': [
      { title: 'Harsh Beniwal', category: 'Instagram', link: 'https://www.instagram.com/reel/CuPQ7pCrPAW', image: '/images/Verticals/HarshBeniwal_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Amit Bhadouria', category: 'Instagram', link: 'https://www.instagram.com/reel/DG28xv1S7NS', image: '/images/Verticals/AmitBhadouria_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Aman Bhadouria', category: 'Instagram', link: 'https://www.instagram.com/reel/DFIWDi3N_Cy', image: '/images/Verticals/AmanBhadouriaa_1_Portronics.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Ashish Chanchlani', category: 'Instagram', link: 'https://www.instagram.com/reel/DPqHZ7TDDMt', image: '/images/Verticals/AshishChanchlani_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Ashish Chanchlani', category: 'Instagram', link: 'https://www.instagram.com/reel/DA2oXmsygUX', image: '/images/Verticals/AshishChanchlani_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPglz4ujHD1', image: '/images/Verticals/Havells_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPV_2gEjA5l', image: '/images/Verticals/Havells_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPVdTTXjMFI', image: '/images/Verticals/Havells_3.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPQTlsdDBGE', image: '/images/Verticals/Havells_4.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DPOfo-2jDc6', image: '/images/Verticals/Havells_5.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Havells', link: 'https://www.instagram.com/reel/DO_Bes1jJp-', image: '/images/Verticals/Havells_6.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DVljGiPkSyU', image: '/images/Verticals/PuravJha_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DT-hqFGkQvN', image: '/images/Verticals/PuravJha_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DNQgb2dMKRw', image: '/images/Verticals/PuravJha_3.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DMaUkwsNrgE', image: '/images/Verticals/PuravJha_4.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Purav jha', category: 'Purav jha', link: 'https://www.instagram.com/reel/DKraiIePAwL', image: '/images/Verticals/PuravJha_5.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Swiss Beauty', category: 'Brand', link: 'https://www.instagram.com/reel/DWl-FznEWXj/?igsh=MXFtdzd5d3AwMDY1cg== ', image: '/images/Verticals/swissbeauty.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'harfunlife', category: 'Brand', link: 'https://www.instagram.com/reel/DI6UNewTGjR/?igsh=amd3OTQ5MjRibHpp', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/491508102_18022698092692320_4612229370725397524_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=rNuwqq-u5mIQ7kNvwE-kw06&_nc_oc=AdqtubOcfUvAf67hlWr2_6roHt1v6RP4ak_ftfzTUPAzQfqvvPBEKaFE3NZIFRi_4kiTSrkaU1JTWfpbb95yGZU1&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=h_7coEETdP6b6ae9khFjRA&_nc_ss=7a3a8&oh=00_Af0tSSu_GZcm7IA-9e6JcdfqltEgsQYThOTy443__W-WOw&oe=69DC1615', aspectRatio: 'aspect-[9/16]' },
      { title: 'harfunlife', category: 'Brand', link: 'https://www.instagram.com/reel/DI1L8kZzvLV/?igsh=NWFxdGhtNmU0MXNm', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/491465139_18022479278692320_4749130829867653764_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=9nJFhTlcbFsQ7kNvwHZVdNN&_nc_oc=AdrzCBje0VrsS0Lm9VWBxld9sAtKegGawKIYtFt8buQFR7OSldn1B-56aSjoLk3CZf93dIeaBLGMTQnbb2ch0lq1&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=Wm2CSycWG-MG3boTpN6FHQ&_nc_ss=7a3a8&oh=00_Af2dvqaRzyJ7wqZYca428XwQoWij3npsllKZYNe7yIhzuw&oe=69DC1E7B', aspectRatio: 'aspect-[9/16]' },
    ],
    'ADS': [
      { title: 'Sundeep Kishan', category: 'Advertisement', link: 'https://www.instagram.com/reel/DDuITIbtTh_/?igsh=MTdvYnR4dWNuZHg3cg==', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/470682526_18381212791107590_7288607925988491107_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=LUTHBndJi1kQ7kNvwE8spvO&_nc_oc=AdqUUf_Zhedlj9W1BQivXrcHkC_jkv_FsbdLoIfzx4pd85cQe8mtqsi7pjeIuQsM1PKzu2tpVLcLPKmKpV7IWEyF&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=GM9irT6057hGvbrt_BsDTA&_nc_ss=7a3a8&oh=00_Af0AM1ZgttenS49o0yytvIcy-XWYCOdyJ7OA97Dvz92_2w&oe=69DC1A2D', aspectRatio: 'aspect-video' },
      { title: 'Sundeep Kishan', category: 'Advertisement', link: 'https://www.instagram.com/reel/DDQ9exiTuWc/?igsh=MThyd3N4ZHgwcWNieQ==', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/469505408_18379557496107590_6626710223467086159_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=110&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=sWBWtgYR1zoQ7kNvwG91ZKQ&_nc_oc=AdoRcOQ4qdN3kVk3wv8lt3ezaTPqopPGBSO58bC9eqr21PO5ZrD8TPET1XmZKNpPX8EbVHAb2sf0zM4lFKJcXqSP&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=vUTVWUrBSYD_61XC91zeqw&_nc_ss=7a3a8&oh=00_Af0j2NWzRgEJND7_41TNG2MBYyuwaLbD5EylxobXGOLPhA&oe=69DC040B', aspectRatio: 'aspect-video' },
      { title: 'Kashish Mahajan', category: 'Instagram', link: 'https://www.instagram.com/reel/C6EGC7JJr2A', image: 'https://scontent.cdninstagram.com/v/t51.71878-15/503043500_1050865507107213_7596016123287172244_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=100&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=CXrE0ApkETYQ7kNvwHxKTiE&_nc_oc=AdozpMqHrT_WquPrh_IEJ9PCgdCwmkkdwbQ91YjVYbib6czGUUfknIQM3gUB-VFX-T0QGTpjcyCbRmyfSw-al-yT&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=AzhcQflgKhjQ6rOOmKY46A&_nc_ss=7a3a8&oh=00_Af0Monhm4llsajtgfm7DPmsR9j0GqbvWoz0DjOrC7TKKIw&oe=69DC26A1', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'Instagram', link: 'https://www.instagram.com/reel/DKEcVYZThL2/?igsh=NnR0c2xkZDNydjY4', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/500718741_18026185568692320_8111907707115653994_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=103&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=igsMjvyX1_kQ7kNvwEY9neD&_nc_oc=AdpU9aog0zdv3BXvC73NTZrdS0CXQ2rNGwKlueQXDwsp99OMBZN3KYtOtOofe7Et_ZnIn8EagZUIswg-7XQFin-l&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=6-u-ruDd3cZYAXY-RBT18A&_nc_ss=7a3a8&oh=00_Af0QzyFePE7Zf-lnM8_WNr1JP0a0Nz6hA6R9zG8Bl6FM2Q&oe=69DC1941', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'Instagram', link: 'https://www.instagram.com/reel/DKCr3dISbFA/?igsh=MTZ1cjNvcWNyZHRyag==', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/500926036_18026185385692320_593256499175505749_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=104&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=N6-kIcay68MQ7kNvwH0ZMO1&_nc_oc=AdpXISIgbftyyhgq0DoqBMFbVw7GXoJJiN6wxmCZ66xFUBI-mqdY7siISJaKQ8pUMgz_7rKpl-aTuCdy2_ndMSxS&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=i0-zc3h38HWPXQ9CoRhs1w&_nc_ss=7a3a8&oh=00_Af0-bHlG1EJDm3IGNgkCM7JkW1PmTXHd4F-PEkkA_4ll2A&oe=69DC1726', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'Instagram', link: 'https://www.instagram.com/reel/DKAN_AoS4T5/?igsh=cWpmNmp3MGxqZ2Fv', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/499893920_18025870820692320_1107978928382895511_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=BFPyHhzCSPYQ7kNvwHXcB4Y&_nc_oc=AdoPBCFSm8CFd0rRb3Za2FY-sQeAzW8v3FRhcEdj6-prf2H9db0qCXJAqYZ-mRYrED65wYc4SnabuTToetvlubE1&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=LokES2pFreIACt7m8xoeBA&_nc_ss=7a3a8&oh=00_Af1JWMwbvxmCfu6S5fJw5qTR_ZIonzc5d5pDPa7dsF653w&oe=69DC0AAE', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'Instagram', link: 'https://www.instagram.com/reel/DI8UnujTUXn/?igsh=NHJrNWs1eWEzMzdi', image: 'https://scontent.cdninstagram.com/v/t51.75761-15/491462312_18022907555692320_8939388850162883776_n.jpg?stp=cmp1_dst-jpg_e35_s640x640_tt6&_nc_cat=110&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=XiwOvO-mc8sQ7kNvwFSfEQd&_nc_oc=Adp9Gvlc58rPYLwT37Sp_iO8tI2URUr9fQaF8QEw8_NM6y87HAult7sAXPDmZx3T2KUuCu8USF-jXv3Hic4_PScc&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=T7bUUv6uhIFHERYpkKATJw&_nc_ss=7a3a8&oh=00_Af2a3b7odCWwF01Acv3d9n_k_4vaxbmLH2xVu33-6hr0kw&oe=69DC1EF9', aspectRatio: 'aspect-video' },
      { title: 'Ulti Copy | Infinity Learn', category: 'Advertisement', link: 'https://youtu.be/9h2bG_DlFKI?si=f_uPDNSODwnoGydq', image: 'https://i.ytimg.com/vi/9h2bG_DlFKI/maxresdefault.jpg', aspectRatio: 'aspect-video' },
    ],
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-black pt-0 pb-20 px-4 sm:px-6 overflow-hidden min-h-screen"
    >
      <div className="w-full max-w-none mx-auto px-4 sm:px-8 md:px-12 lg:px-24 relative z-10">

        {/* HEADER */}
        <div
          className="mb-8 md:mb-12"
        >
          <h2 className="text-[clamp(2.4rem,10vw,7rem)] font-bold text-white tracking-tight">
            OUR WORK
          </h2>
          <p className="text-white/60 text-base sm:text-lg md:text-xl mt-4 sm:mt-6 max-w-2xl">
            More than visuals, we create impact.
          </p>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-8 mb-12 sm:mb-16">
          {categories.map((category, index) => (
            <Fragment key={category}>
              <button
                onClick={() => setActiveCategory(category)}
                className={`px-3 sm:px-6 py-2 text-xs sm:text-sm md:text-base tracking-[0.1em] sm:tracking-[0.2em] uppercase transition-all duration-300 border ${activeCategory === category
                  ? 'border-white text-white font-bold'
                  : 'border-transparent text-white/50 hover:text-white'
                  }`}
              >
                {category}
              </button>
              {/* Force line break after 'Music Videos' (index 1) on mobile */}
              {index === 1 && <div className="w-full sm:hidden"></div>}
            </Fragment>
          ))}
        </div>

        {/* GRID */}
        <div
          key={activeCategory}
          className={`grid grid-cols-1 ${activeCategory === 'Verticals'
            ? 'sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'
            : 'sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16'
            } mb-8`}
        >
          {projectsData[activeCategory].map((project, index) => {
            const isExternal = typeof project.image === 'string' && project.image.startsWith('http');
            const isPublic = typeof project.image === 'string' && project.image.startsWith('/');
            const imgSrc = project.isStatic ? project.image : project.image;

            return (
              <a
                key={`${activeCategory}-${index}`}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative ${project.aspectRatio} rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-colors duration-500 block`}
              >
                {/* IMAGE OR FALLBACK */}
                <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
                  {project.image ? (
                    isExternal ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes={activeCategory === 'Verticals' ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <Image
                        src={imgSrc}
                        alt={project.title}
                        fill
                        sizes={activeCategory === 'Verticals' ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    )
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-black transition-transform duration-700 group-hover:scale-105" />
                  )}

                  {/* Deep Cinematic Gradient */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* PLAY BUTTON (Center) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/40 border-[1.5px] border-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-black/50 transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 ml-1 fill-white transition-colors duration-500 group-hover:fill-black">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* CONTENT */}
                <div
                  className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-2"
                >
                  <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/70 mb-2 font-medium">
                    {project.category}
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white leading-tight">
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className="text-white/50 text-xs sm:text-sm mt-2 line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}