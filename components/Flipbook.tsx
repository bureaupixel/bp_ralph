"use client";

import { useState, useRef } from "react";
import styles from "./Flipbook.module.css";

type Page = {
  id: string;
  content: React.ReactNode;
};

const pages: Page[] = [
  {
    id: "cover",
    content: <h1 className="text-4xl font-bold">Cover</h1>
  },
  {
    id: "page-1",
    content: (
      <div>
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
          Page 1
        </h2>
        <p className="text-sm sm:text-base">
          Simple text content layout
        </p>
      </div>
    )
  },
  {
    id: "page-2",
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gray-100 p-2">Left column</div>
        <div className="bg-gray-200 p-2">Right column</div>
      </div>
    )
  },
  {
    id: "page-3",
    content: (
      <div className="bg-blue-100 p-3 sm:p-4 md:p-6 rounded">
        Custom styled page
      </div>
    )
  },
  {
    id: "back-cover",
    content: <h1 className="text-2xl">Back Cover</h1>
  }
];

export default function Flipbook(): JSX.Element {
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const isResponsivePage = (id: string) =>
    id !== "cover" && id !== "back-cover";

  const nextPage = () => {
    setCurrentPage((p) =>
      Math.min(p + 1, pages.length - 1)
    );
  };

  const prevPage = () => {
    setCurrentPage((p) => Math.max(p - 1, 0));
  };

  // 👉 Swipe support (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;

    if (deltaX > 50) prevPage(); // swipe right
    if (deltaX < -50) nextPage(); // swipe left

    touchStartX.current = null;
  };

  return (
    <div className={styles.wrapper}>
      {/* Book */}
      <div
        className={`${styles.book} w-full max-w-5xl mx-auto px-2 sm:px-4`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Desktop: two-page spread */}
        <div className="hidden md:grid grid-cols-2 gap-4">
          {[0, 1].map((offset) => {
            const index = currentPage + offset;
            const page = pages[index];

            if (!page) return null;

            return (
              <div
                key={page.id}
                className="aspect-[3/4] w-full relative"
              >
                <div
                  className={`w-full h-full border rounded shadow bg-white ${
                    isResponsivePage(page.id)
                      ? "p-6 text-base"
                      : ""
                  }`}
                >
                  {page.content}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: single page */}
        <div className="md:hidden">
          <div className="aspect-[3/4] w-full relative">
            <div
              className={`w-full h-full border rounded shadow bg-white ${
                isResponsivePage(pages[currentPage].id)
                  ? "p-4 text-sm"
                  : ""
              }`}
            >
              {pages[currentPage].content}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mt-4">
        <button
          className="px-3 py-1 border rounded"
          onClick={prevPage}
        >
          Previous
        </button>
        <button
          className="px-3 py-1 border rounded"
          onClick={nextPage}
        >
          Next
        </button>
      </div>

      {/* Navigation */}
      <div className="flex justify-center flex-wrap gap-2 mt-4">
        {pages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index)}
            className={`px-2 py-1 border rounded ${
              currentPage === index ? "bg-black text-white" : ""
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}