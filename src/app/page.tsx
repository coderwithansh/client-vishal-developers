
"use client";

import React, { useState, useEffect, useCallback } from "react";

type MediaCategory =
  | "All"
  | "Pool & Outdoors"
  | "Rooms & Stay"
  | "Videos";

interface GalleryItem {
  id: number;
  title: string;
  subtitle: string;
  category: Exclude<MediaCategory, "All">;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  featured?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Crystal Azure Swimming Pool",
    subtitle: "Serene poolside lounge & family recreation zone",
    category: "Pool & Outdoors",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311097/Pool-Outdoors1.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Luxury Heritage Villa Suite",
    subtitle: "Elegant interiors with private garden sit-out",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/f_auto/q_auto/room2.jpg",
  },
  {
    id: 3,
    title: "Resort Aerial & Nature Walkthrough",
    subtitle: "Experience Vishal Farm & Resort in motion",
    category: "Videos",
    type: "video",
    thumbnail:
      "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311098/banner2.jpeg",
    src: "https://res.cloudinary.com/ypeoaarf/video/upload/v1796376401/video3.mp4",
    featured: true,
  },
  {
    id: 4,
    title: "Evening Gazebo & Palm Walk",
    subtitle: "Peaceful sunset walks surrounded by nature at Sagni Ghat",
    category: "Pool & Outdoors",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311097/Pool-Outdoors3.jpg",
  },
  {
    id: 5,
    title: "Deluxe Courtyard Cottage",
    subtitle: "Modern comfort blended with serene farm tranquility",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/room1.jpg",
  },
  {
    id: 6,
    title: "Resort Aerial & Nature Walkthrough",
    subtitle: "Experience Vishal Farm & Resort in motion",
    category: "Videos",
    type: "video",
    thumbnail:
      "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311098/banner1.jpeg",
    src: "https://res.cloudinary.com/ypeoaarf/video/upload/v1796311144/video.mp4",
    featured: true,
  },
  {
    id: 7,
    title: "Deluxe Courtyard Cottage",
    subtitle: "Modern comfort blended with serene farm tranquility",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/room3.jpeg",
  },
  {
    id: 8,
    title: "Deluxe Courtyard Cottage",
    subtitle: "Modern comfort blended with serene farm tranquility",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/room4.jpg",
  },
  {
    id: 9,
    title: "Deluxe Courtyard Cottage",
    subtitle: "Modern comfort blended with serene farm tranquility",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/room5.jpeg",
  },
  {
    id: 10,
    title: "Deluxe Courtyard Cottage",
    subtitle: "Modern comfort blended with serene farm tranquility",
    category: "Rooms & Stay",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/room6.jpeg",
  },
  {
    id: 11,
    title: "Pool & Outdoors",
    subtitle: "Enjoy beautiful outdoor resort spaces",
    category: "Pool & Outdoors",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/Pool-Outdoors4.jpeg",
  },
  {
    id: 12,
    title: "Resort Garden",
    subtitle: "Peaceful surroundings and greenery",
    category: "Pool & Outdoors",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/Pool-Outdoors3.jpeg",
  },
  {
    id: 13,
    title: "Outdoor Resort View",
    subtitle: "Beautiful outdoor resort experience",
    category: "Pool & Outdoors",
    type: "image",
    src: "https://res.cloudinary.com/ypeoaarf/image/upload/v1796311099/Pool-Outdoors4.jpeg",
  },
];

const CATEGORIES: MediaCategory[] = [
  "All",
  "Pool & Outdoors",
  "Rooms & Stay",
  "Videos",
];


export default function ResortGalleryPage() {
  // Starting page / brochure page / payment page states
  const [showBrochure, setShowBrochure] = useState(false);
  const [showPaymentPhoto, setShowPaymentPhoto] = useState(false);

  // Gallery states
  const [activeCategory, setActiveCategory] =
    useState<MediaCategory>("All");

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  // Filter gallery items
  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(
        (item) => item.category === activeCategory
      );

  const selectedItem =
    selectedIndex !== null
      ? filteredItems[selectedIndex] ?? null
      : null;

  // Next image / video
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  // Previous image / video
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) %
        filteredItems.length
    );
  }, [filteredItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setShowPaymentPhoto(false);
      }

      if (selectedIndex !== null) {
        if (e.key === "ArrowRight") {
          handleNext();
        }

        if (e.key === "ArrowLeft") {
          handlePrev();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleNext, handlePrev]);

  // Category count
  const getCategoryCount = (category: MediaCategory) => {
    if (category === "All") {
      return GALLERY_ITEMS.length;
    }

    return GALLERY_ITEMS.filter(
      (item) => item.category === category
    ).length;
  };

  // Go back to landing page
  const handleHome = () => {
    setShowBrochure(false);
    setActiveCategory("All");
    setSelectedIndex(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const GOOGLE_MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Vishal+Green+Resort+Sagni+Ghat+Kadiya+Dhamdha+Durg+Chhattisgarh";

  const GOOGLE_MAPS_EMBED =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.1982402977915!2d81.37828619999999!3d21.2636191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2919001034df29%3A0x3e9f838c834bca27!2sVishal%20Green%20Resort!5e0!3m2!1sen!2sin!4v1796301084842!5m2!1sen!2sin";

  // ==========================================
  // STARTING PAGE
  // ==========================================

  if (!showBrochure) {
    return (
      <div className="min-h-screen bg-[#FAF8F2] flex flex-col items-center px-4 pt-8 mt-13 sm:mt-5 sm:pt-12">

        <div className="w-full max-w-5xl bg-white border border-[#E9E0D0] rounded-[24px] shadow-[0_10px_35px_rgba(0,0,0,0.04)] p-6 sm:p-8">

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#285443]">
            Explore Our Resort
          </h1>

          <p className="text-lg sm:text-xl text-[#6D7971] mt-2">
            Select from the options below:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">

            {/* Google Maps */}
            <a
              href="/location"
              target="_blank"
              className="min-h-[102px] flex flex-col items-center justify-center text-center rounded-2xl
              bg-[#254B3D] text-white hover:bg-[#1D2620]
              hover:-translate-y-1 transition-all duration-300 px-4 py-5 cursor-pointer"
            >
              <span className="text-lg font-bold">
                📍 View Location on Google Maps
              </span>
              <span className="text-sm text-white/80">
                Resort map and directions

              </span>
            </a>

            {/* View Brochure */}
            <button
              type="button"
              onClick={() => {
                setShowBrochure(true);
                window.scrollTo({
                  top: 0,
                  behavior: "instant",
                });
              }}
              className="min-h-[102px] flex flex-col items-center justify-center text-center rounded-2xl bg-[#F1E7D1] border border-[#DEC58E] text-[#4B3920] hover:bg-[#EBDDCA] hover:-translate-y-1 transition-all duration-300 px-4 py-5 cursor-pointer"
            >
              <span className="text-lg sm:text-xl font-bold">
                📸 View Resort Brochure
              </span>

              <span className="text-sm mt-1 opacity-90">
                View photos and videos
              </span>
            </button>

          </div>

          <p className="text-sm text-[#7C857E] mt-6 leading-relaxed">
            We invite you to explore the location of our resort via our beautiful photos and videos.
            Prior to creating the final QR code, kindly confirm the precise Google Maps share link.
          </p>

        </div>

        <footer className="text-sm text-[#7C857E] mt-16 text-center">
          VISHAL GREEN RESORT • Digital Brochure
          <p className="text-xs text-[#7C857E mt-1">
            Designed &amp; Developed by{" "}
            <a
              href="https://www.instagram.com/er.anshh_x/?__pwa=1#"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#4562d8] transition-colors"
            >
              Ansh Dewangan
            </a>
          </p>
        </footer>

      </div>
    );
  }

  // ==========================================
  // COMPLETE RESORT BROCHURE / GALLERY PAGE
  // ==========================================

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFAF0] text-[#1D2620]">

      {/* Top Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#1D2620] via-[#D8AD45] to-[#1D2620]" />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FFFAF0]/95 backdrop-blur-md border-b border-[#D8AD45]/25">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-20 flex flex-wrap items-center justify-between gap-3 py-3">

          <a
            href="#top"
            className="flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-full bg-[#1D2620] text-[#D8AD45] border border-[#D8AD45]/60 flex items-center justify-center font-serif text-xl font-bold shadow-md">
              M
            </div>

            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1D2620]">
                Vishal Green Resort
              </span>

              <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#8E6B1F] font-medium">
                Farm • Stay • Retreat
              </span>
            </div>
          </a>

          <nav className="flex items-center gap-3 sm:gap-6 text-sm font-medium text-[#1D2620]/85">

            <button
              onClick={handleHome}
              className="px-3 py-2 rounded-full border border-[#D8AD45]/50 hover:bg-[#F4EDE0] transition-all"
            >
              ← Home
            </button>

            <a
              href="#gallery"
              className="hidden sm:inline-block hover:text-[#9E7822] transition-colors"
            >
              Gallery
            </a>

            <a
              href="#highlights"
              className="hidden sm:inline-block hover:text-[#9E7822] transition-colors"
            >
              Experiences
            </a>

            <a
              href="#location"
              className="px-4 py-2 rounded-full bg-[#1D2620] text-[#FFFAF0] hover:bg-[#2A372E] border border-[#D8AD45]/40 transition-all shadow-sm"
            >
              Location
            </a>

            <button
              type="button"
              onClick={() => setShowPaymentPhoto(true)}
              className="px-4 py-2 rounded-full bg-[#1D2620] text-[#FFFAF0] hover:bg-[#2A372E] border border-[#D8AD45]/40 transition-all shadow-sm"
            >
              Payment
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#1D2620] text-[#FFFAF0] py-24 sm:py-32"
      >

        <div
          className="absolute inset-0 bg-cover bg-center scale-105 opacity-35"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/ypeoaarf/image/upload/v1796311098/banner2.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#1D2620]/80 via-[#1D2620]/70 to-[#1D2620]" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#D8AD45]/15 border border-[#D8AD45]/40 text-[#D8AD45] text-xs font-semibold uppercase tracking-[0.22em] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8AD45]" />
            Sagni Ghat Kadiya • Dhamdha, Durg (C.G.)
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-6">
            Relax, Rejoice &amp; Unwind in{" "}
            <span className="text-[#D8AD45] italic font-normal">
              Timeless Serenity
            </span>
          </h1>

          <div className="flex items-center justify-center gap-3 mb-7">
            <span className="h-px w-12 bg-[#D8AD45]/50" />
            <span className="text-[#D8AD45] text-sm">✦</span>
            <span className="h-px w-12 bg-[#D8AD45]/50" />
          </div>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FFFAF0]/80 leading-relaxed mb-10">
            Explore our curated photo and video showcase of
            tranquil poolside retreats, lush farm landscapes,
            and luxury stays crafted for peaceful getaways.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">

            <a
              href="#gallery"
              className="px-8 py-3.5 rounded-full bg-[#D8AD45] text-[#1D2620] font-semibold text-sm hover:bg-[#e5bc58] transition-all shadow-lg shadow-black/25"
            >
              Explore Photo &amp; Video Gallery
            </a>

            <a
              href="#location"
              className="px-8 py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-[#D8AD45]/40 text-[#FFFAF0] font-medium text-sm hover:bg-white/20 transition-all"
            >
              Visit Resort
            </a>

          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="bg-[#F4EDE0] border-b border-[#D8AD45]/25">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          {[
            ["Azure Pool", "Leisure & Lounging"],
            ["Villa Stays", "Serene Farm Cottages"],
            ["Lush Greenery", "Garden Walks & Gazebos"],
            ["Dhamdha • Durg", "Peaceful Nature Retreat"],
          ].map(([title, subtitle]) => (
            <div key={title}>
              <p className="font-serif text-xl sm:text-2xl font-bold text-[#1D2620]">
                {title}
              </p>

              <p className="text-xs uppercase tracking-wider text-[#1D2620]/65 mt-0.5">
                {subtitle}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Gallery Section */}
      <main
        id="gallery"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7822] mb-2">
              Visual Showcase
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1D2620]">
              Captured Moments &amp; Spaces
            </h2>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">

            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${isActive
                    ? "bg-[#1D2620] text-[#D8AD45] shadow-md ring-1 ring-[#D8AD45]/50"
                    : "bg-white text-[#1D2620]/75 border border-[#1D2620]/10 hover:border-[#D8AD45] hover:text-[#1D2620]"
                    }`}
                >

                  <span>{category}</span>

                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full ${isActive
                      ? "bg-[#D8AD45]/20 text-[#D8AD45]"
                      : "bg-[#F4EDE0] text-[#1D2620]/70"
                      }`}
                  >
                    {getCategoryCount(category)}
                  </span>

                </button>
              );
            })}

          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title}`}
              className={`group relative overflow-hidden rounded-2xl bg-[#1D2620] shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer border border-[#1D2620]/10 text-left ${item.featured
                ? "lg:col-span-2 aspect-[16/10]"
                : "aspect-[4/3]"
                }`}
            >

              <img
                src={
                  item.type === "video"
                    ? item.thumbnail!
                    : item.src
                }
                alt={item.title}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-95"
              />

              {/* Gold Border */}
              <div className="absolute inset-3 rounded-xl border border-[#D8AD45]/0 group-hover:border-[#D8AD45]/50 transition-colors duration-500 pointer-events-none z-10" />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D2620]/95 via-[#1D2620]/25 to-transparent" />

              {/* Badges */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-10">

                <span className="px-3.5 py-1 rounded-full bg-[#FFFAF0]/95 backdrop-blur-sm text-[#1D2620] text-xs font-semibold shadow-sm">
                  {item.category}
                </span>

                <span className="px-3 py-1 rounded-full bg-[#1D2620]/80 backdrop-blur-sm text-[#D8AD45] border border-[#D8AD45]/30 text-[11px] uppercase tracking-wider font-medium">
                  {item.type === "video" ? "Video" : "Photo"}
                </span>

              </div>

              {/* Video Play Icon */}
              {item.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-[#D8AD45] text-[#1D2620] flex items-center justify-center shadow-2xl ring-8 ring-[#D8AD45]/25 group-hover:scale-110 transition-transform">

                    <svg
                      className="w-7 h-7 ml-1 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>

                  </div>
                </div>
              )}

              {/* Bottom Information */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-[#FFFAF0] z-10 pointer-events-none">

                <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-1.5 group-hover:text-[#D8AD45] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#FFFAF0]/80 line-clamp-2">
                  {item.subtitle}
                </p>

              </div>

            </button>
          ))}

        </div>
      </main>

      {/* Experiences Section */}
      <section
        id="highlights"
        className="bg-[#F4EDE0] border-y border-[#D8AD45]/25 py-20"
      >

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E7822] mb-2">
              Resort Experiences
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1D2620]">
              Crafted for Peaceful Getaways
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
              {
                number: "01",
                title: "Serene Farm Stay & Pool",
                description:
                  "Unwind with family and friends in private cottages, lush gardens, and refreshing pool facilities.",
              },
              {
                number: "02",
                title: "Nature Walks & Outdoor Lounging",
                description:
                  "Stroll through palm-lined pathways, peaceful gazebos, and open greenery away from city noise.",
              },
              {
                number: "03",
                title: "Corporate & Family Retreats",
                description:
                  "Ideal venue near Durg & Dhamdha for day picnics, weekend stays, and executive offsites.",
              },
            ].map((experience) => (
              <div
                key={experience.number}
                className="p-8 rounded-2xl bg-[#FFFAF0] border border-[#D8AD45]/30 shadow-sm hover:shadow-md transition-shadow"
              >

                <div className="w-12 h-12 rounded-xl bg-[#1D2620] text-[#D8AD45] font-serif text-xl font-bold flex items-center justify-center">
                  {experience.number}
                </div>

                <h3 className="font-serif text-xl font-bold mt-5 mb-2.5 text-[#1D2620]">
                  {experience.title}
                </h3>

                <p className="text-sm text-[#1D2620]/75 leading-relaxed">
                  {experience.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>
      {/* Footer / Location */}
      <footer
        id="location"
        className="bg-[#1D2620] text-[#FFFAF0] py-16 sm:py-20"
      >

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          <div className="lg:col-span-5 space-y-5">

            <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#D8AD45]">
              Find Us
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFAF0] leading-tight">
              Vishal Green &amp; Resort
            </h2>

            <p className="text-base text-[#FFFAF0]/80 leading-relaxed">
              Sagni Ghat Kadiya, Tahsil Dhamdha,
              District Durg, Chhattisgarh (C.G.)
            </p>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D8AD45] text-[#1D2620] font-semibold text-sm hover:bg-[#e5bc58] transition-colors shadow-md"
            >
              Open in Google Maps ↗
            </a>

            <div className="pt-6 border-t border-white/10">

              <button
                onClick={handleHome}
                className="text-sm text-[#D8AD45] hover:text-white transition-colors"
              >
                ← Back to Home
              </button>

              <p className="text-xs text-[#FFFAF0]/50 mt-5">
                © {new Date().getFullYear()} Vishal Green Resort.
                All rights reserved.
              </p>
              <p className="text-xs text-[#FFFAF0]/50 mt-1">
                Designed &amp; Developed by{" "}
                <a
                  href="https://www.instagram.com/er.anshh_x/?__pwa=1#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#4562d8] transition-colors"
                >
                  Ansh Dewangan
                </a>
              </p>

            </div>

          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-[#D8AD45]/40 shadow-2xl bg-[#141B16]">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="360"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Vishal Green Resort Google Maps Location"
                className="w-full block"
              />
            </div>
          </div>
        </div>
      </footer>

      {/* Image / Video Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#1D2620] rounded-2xl overflow-hidden border border-[#D8AD45]/40 shadow-2xl"
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#D8AD45] hover:text-[#1D2620] flex items-center justify-center transition-colors cursor-pointer"
            >
              ✕
            </button>
            {/* Previous */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous item"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 text-white hover:bg-[#D8AD45] hover:text-[#1D2620] flex items-center justify-center transition-colors cursor-pointer"
              >
                ‹
              </button>
            )}

            {/* Next */}
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next item"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 text-white hover:bg-[#D8AD45] hover:text-[#1D2620] flex items-center justify-center transition-colors cursor-pointer"
              >
                ›
              </button>
            )}

            {/* Media */}
            <div className="bg-black flex items-center justify-center max-h-[75vh]">

              {selectedItem.type === "video" ? (

                <video
                  key={selectedItem.src}
                  src={selectedItem.src}
                  poster={selectedItem.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[75vh] object-contain"
                >
                  Your browser does not support video playback.
                </video>

              ) : (

                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="w-full max-h-[75vh] object-contain"
                />
              )}
            </div>
            {/* Media Details */}
            <div className="p-6 text-[#FFFAF0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D8AD45]">
                  {selectedItem.category}
                </span>
                <h3 className="font-serif text-2xl font-bold mt-0.5">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-[#FFFAF0]/75 mt-1">
                  {selectedItem.subtitle}
                </p>
              </div>
              <div className="text-xs font-medium text-[#D8AD45] bg-[#D8AD45]/10 border border-[#D8AD45]/30 px-3.5 py-1.5 rounded-full self-start sm:self-center">
                {selectedIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Payment Photo Modal */}
      {showPaymentPhoto && (
        <div
          onClick={() => setShowPaymentPhoto(false)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md
    flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl p-4
      max-w-md w-full shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowPaymentPhoto(false)}
              className="absolute -top-3 -right-3 w-10 h-10
        rounded-full bg-[#1D2620] text-white
        flex items-center justify-center text-xl
        hover:bg-red-600 transition-colors"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold text-center text-[#1D2620] mb-4">
              Payment QR Code
            </h2>

            {/* Payment Image */}
            <img
              src="/payment-qr.jpeg"
              alt="Resort Payment QR Code"
              loading="lazy"
              decoding="async"
              className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
            />
            <p className="text-center text-sm text-gray-600 mt-3">
              Scan QR Code to make payment.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
