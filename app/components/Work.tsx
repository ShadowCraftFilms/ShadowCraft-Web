'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { useState, useRef, Fragment } from 'react';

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
        image: '/images/WebShows/Workfromhills-Cover.webp',
        isStatic: true,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Dhruv Taara',
        category: 'To Do originals',
        description: 'Series of 10 Ep.',
        link: 'https://youtube.com/playlist?list=PL85Emobn7q2ymwEAsGaQO7wdPTfQkoF_o&si=bdeDrQbYWNI7CK6T',
        image: '/images/WebShows/dhruvTara.webp',
        aspectRatio: 'aspect-video',
      },
      {
        title: '9/11',
        category: 'Gaurav Arora',
        description: 'Series of 5 Ep.',
        link: 'https://youtube.com/playlist?list=PLLvDfpMhGw420ax8Z432vHtiI2fEW191O&si=SmY5_AjO5DCTuNFr',
        image: '/images/WebShows/911GauravArora-cover.webp',
        isStatic: true,
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Boys hostel',
        category: 'Hasley india',
        description: 'Series of 6 Ep.',
        link: 'https://youtube.com/playlist?list=PLl_PbZnO2JTcFQS_Q8S7rkZpAbLInrzKd&si=munpAgwvQuYR9MpF',
        image: '/images/WebShows/Boyshostel-cover.webp',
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
      },
      {
        title: 'Meri IIT vali G.f',
        category: 'Swagger Sharma',
        description: 'Season 2',
        link: 'https://youtu.be/BxX5ao6guzk?si=lZtxJI3PurwW49mr',
        image: 'https://i.ytimg.com/vi/BxX5ao6guzk/maxresdefault.jpg',
        aspectRatio: 'aspect-video',
      },
      {
        title: 'Trust Issues',
        category: 'Swagger Sharma',
        description: 'MX Player',
        link: 'https://www.mxplayer.in/show/watch-trust-issues-series-online-e23eb7ea0d4cd76ffa9d0311055363d4',
        image: 'https://qqcdnpictest.mxplay.com/pic/75e2df66589065db48350b542e8f0a1b/en/16x9/320x180/dfe98d806f9ccedb78364e4f0e6a6caf_1920x1080.webp',
        aspectRatio: 'aspect-video',
      }
    ],
    'Music Videos': [
      { title: 'Aditya Rikhari – Paaro', category: 'Music', link: 'https://youtu.be/DxsDekHDKXo', image: 'https://i.ytimg.com/vi/DxsDekHDKXo/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings – Woh Tum Ho', category: 'Music', link: 'https://youtu.be/o_2zUNUdzNs', image: 'https://i.ytimg.com/vi/o_2zUNUdzNs/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Jubin Nautiyal – Main Na Jaanu Kyun', category: 'Music', link: 'https://youtu.be/eEGvx1kaw4Q', image: 'https://i.ytimg.com/vi/eEGvx1kaw4Q/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Humdum', category: 'Music', link: 'https://youtu.be/HEGQOuo66jY', image: 'https://i.ytimg.com/vi/HEGQOuo66jY/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'MC SQUARE – Chai Aur Tum', category: 'Music', link: 'https://youtu.be/jhO8rOtIBUM', image: 'https://i.ytimg.com/vi/jhO8rOtIBUM/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Elvish Yadav – Meter Khench Ke', category: 'Music', link: 'https://youtu.be/CRL-kbzVCjw', image: 'https://i.ytimg.com/vi/CRL-kbzVCjw/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Teri Yaad', category: 'Music', link: 'https://youtu.be/R-sh3kfdHQ4', image: 'https://i.ytimg.com/vi/R-sh3kfdHQ4/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings Lounge – Sufiyana Sham', category: 'Music', link: 'https://youtu.be/VlyLyBqNvVE', image: 'https://i.ytimg.com/vi/VlyLyBqNvVE/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings Lounge – Sufiyana Sham 2', category: 'Music', link: 'https://youtu.be/XKwXKA4RQuU?si=80PywGZz7Y6wZlxf ', image: 'https://i.ytimg.com/vi/XKwXKA4RQuU/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Aditya Rikhari – Tinka', category: 'Music', link: 'https://youtu.be/w8C156-2W8c?si=_6fZkviaOsv1sIB3 ', image: 'https://i.ytimg.com/vi/w8C156-2W8c/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Raga – Rap Ka Mausam', category: 'Music', link: 'https://youtu.be/YDQQpC6zC4o?si=c1tXot-T48PK78v7 ', image: 'https://i.ytimg.com/vi/YDQQpC6zC4o/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Rehaa and Prateek Gandhi – Chaliye', category: 'Music', link: 'https://youtu.be/Vsk0T2ICGMI?si=hlGSKrlKYxJCzR5-', image: 'https://i.ytimg.com/vi/Vsk0T2ICGMI/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Prateek Gandhi – Chand Raat', category: 'Music', link: 'https://youtu.be/IHq06vOCb1E?si=JSIbZbreHG799jp_', image: 'https://i.ytimg.com/vi/IHq06vOCb1E/hqdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Twin Strings – Afro x Bollywood', category: 'Music', link: 'https://youtu.be/DPmlt4pZLRM?si=0wuZ6lG5C-IN0DTK', image: 'https://i.ytimg.com/vi/DPmlt4pZLRM/hqdefault.jpg', aspectRatio: 'aspect-video' },
    ],
    'Fiction': [
      { title: 'Checkmate', category: 'Harsh beniwal', link: 'https://youtu.be/NlwVW-_LPBs?si=uE39L9NvrvkuIMPG', image: 'https://i.ytimg.com/vi/NlwVW-_LPBs/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Outlast short film', category: 'Badge 99', link: 'https://youtu.be/mNskHRBjvHw?si=z2B1ZMKssUVyc38d', image: 'https://i.ytimg.com/vi/mNskHRBjvHw/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Mera junior', category: 'Amit bhadana', link: 'https://youtu.be/YTRC7Ym7z1w?si=a2fh8C780F2tVa9D', image: 'https://i.ytimg.com/vi/YTRC7Ym7z1w/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Phir Wahi Raat', category: 'Purav Jha', link: 'https://youtu.be/rYlNYeGT-RE?si=QjZSA8DFqNmnp6l2 ', image: 'https://i.ytimg.com/vi/rYlNYeGT-RE/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Puppets Episode 2', category: 'Purav Jha', link: 'https://youtu.be/4b8BVrkw0w0?si=b6HOKpAZIG8xZoBn ', image: 'https://i.ytimg.com/vi/4b8BVrkw0w0/maxresdefault.jpg', aspectRatio: 'aspect-video' },
      { title: 'Who Killed Jessica? Ep 01', category: 'Purav Jha', link: 'https://youtu.be/mp83Hr6KaOA?si=lLVC8cOf0QSLvG0W ', image: 'https://i.ytimg.com/vi/mp83Hr6KaOA/maxresdefault.jpg', aspectRatio: 'aspect-video' },
    ],
    'Verticals': [
      { title: 'OG Beauty', category: 'Ashish Chanchlani', link: 'https://www.instagram.com/reel/DA2oXmsygUX', image: '/images/Verticals/AshishChanchlani_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Swiggy Instamart', category: 'Purav jha', link: 'https://www.instagram.com/reel/DT-hqFGkQvN', image: '/images/Verticals/PuravJha_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells Glamtubes', category: 'Sanaya Irani', link: 'https://www.instagram.com/reel/DPglz4ujHD1', image: '/images/Verticals/Havells_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells AirGlam3X', category: 'Heli Daruwala', link: 'https://www.instagram.com/reel/DPV_2gEjA5l', image: '/images/Verticals/Havells_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Realme', category: 'Ashish Chanchlani', link: 'https://www.instagram.com/reel/DPqHZ7TDDMt', image: '/images/Verticals/AshishChanchlani_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'inDrive', category: 'Harsh Beniwal', link: 'https://www.instagram.com/reel/CuPQ7pCrPAW', image: '/images/Verticals/HarshBeniwal_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Vivo', category: 'Aman Bhadouria', link: 'https://www.instagram.com/reel/DG28xv1S7NS', image: '/images/Verticals/AmitBhadouria_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Portronics', category: 'Aman Bhadouria', link: 'https://www.instagram.com/reel/DFIWDi3N_Cy', image: '/images/Verticals/AmanBhadouriaa_1_Portronics.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells HexoPlus', category: 'Amrita Raichand', link: 'https://www.instagram.com/reel/DPVdTTXjMFI', image: '/images/Verticals/Havells_3.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Tahir Raj Bhasin', link: 'https://www.instagram.com/reel/DPQTlsdDBGE', image: '/images/Verticals/Havells_4.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Varun Sharma', link: 'https://www.instagram.com/reel/DPOfo-2jDc6', image: '/images/Verticals/Havells_5.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Havells', category: 'Kunal Kapur', link: 'https://www.instagram.com/reel/DO_Bes1jJp-', image: '/images/Verticals/Havells_6.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'iQOOZ11x', category: 'Purav jha', link: 'https://www.instagram.com/reel/DVljGiPkSyU', image: '/images/Verticals/PuravJha_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'infinix GT305G', category: 'Purav jha', link: 'https://www.instagram.com/reel/DNQgb2dMKRw', image: '/images/Verticals/PuravJha_3.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'iQOOZ10R', category: 'Purav jha', link: 'https://www.instagram.com/reel/DMaUkwsNrgE', image: '/images/Verticals/PuravJha_4.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'OG Beauty', category: 'Purav jha', link: 'https://www.instagram.com/reel/DKraiIePAwL', image: '/images/Verticals/PuravJha_5.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Swiss Beauty', category: 'Swiss Beauty', link: 'https://www.instagram.com/reel/DWl-FznEWXj/?igsh=MXFtdzd5d3AwMDY1cg== ', image: '/images/Verticals/swissbeauty.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DI6UNewTGjR/?igsh=amd3OTQ5MjRibHpp', image: '/images/Verticals/harfunlife_1.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DI1L8kZzvLV/?igsh=NWFxdGhtNmU0MXNm', image: '/images/Verticals/harfunlife_2.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DI8UnujTUXn/?igsh=NHJrNWs1eWEzMzdi', image: '/images/Ads/harfunlife_6.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Samsung', category: 'Fukra Insaan', link: 'https://www.instagram.com/reel/Db0W482vsVS/?avpt=MWFycmViYWY2bmZseA==', image: '/images/Verticals/fukra-insaan.webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Samsung', category: 'Fukra Insaan', link: 'https://www.instagram.com/reel/DcGN31Ftyv8/?dmpr=a3J5MGJlZzEwZDFs', image: '/images/Verticals/fukra-insaan-1 (1).webp', aspectRatio: 'aspect-[9/16]' },
      { title: 'Ghar Soaps', category: 'Mridul Tiwari', link: 'https://www.instagram.com/reel/Dc0yg0izqew/?fqnt=bncwaWt6cDZwenR0', image: '/images/Verticals/mridul_tiwari.webp', aspectRatio: 'aspect-[9/16]' },
    ],
    'ADS': [
      { title: 'Sundeep Kishan', category: 'Paradise Biryani', link: 'https://www.instagram.com/reel/DDuITIbtTh_/?igsh=MTdvYnR4dWNuZHg3cg', image: '/images/Ads/sundeepKishan-1.webp', aspectRatio: 'aspect-video' },
      { title: 'Sundeep Kishan', category: 'Paradise Biryani', link: 'https://www.instagram.com/reel/DDQ9exiTuWc/?igsh=MThyd3N4ZHgwcWNieQ', image: '/images/Ads/sundeepKishan-2.webp', aspectRatio: 'aspect-video' },
      { title: 'Kashish Mahajan', category: 'Aqualens', link: 'https://www.instagram.com/reel/C6EGC7JJr2A', image: '/images/Ads/kashishMahajan_1.webp', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DKEcVYZThL2/?igsh=NnR0c2xkZDNydjY4', image: '/images/Ads/harfunlife_3.webp', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DKCr3dISbFA/?igsh=MTZ1cjNvcWNyZHRyag==', image: '/images/Ads/harfunlife_4.webp', aspectRatio: 'aspect-video' },
      { title: 'harfunlife', category: 'harfunlife', link: 'https://www.instagram.com/reel/DKAN_AoS4T5/?igsh=cWpmNmp3MGxqZ2Fv', image: '/images/Ads/harfunlife_5.webp', aspectRatio: 'aspect-video' },
      { title: 'Ulti Copy | Infinity Learn', category: 'Infinity Learn', link: 'https://youtu.be/9h2bG_DlFKI?si=f_uPDNSODwnoGydq', image: 'https://i.ytimg.com/vi/9h2bG_DlFKI/maxresdefault.jpg', aspectRatio: 'aspect-video' },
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