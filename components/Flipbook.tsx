"use client";

import { useState } from "react";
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
        Custom styled page with background
      </div>
    )
  },
  {
    id: "back-cover",
    content: <h1 className="text-2xl">Back Cover</h1>
  }
];

export default function Flipbook(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<number>(0);

  const isResponsivePage = (id: string) =>
    id !== "cover" && id !== "back-cover";

  const nextPage = (): void => {
    setCurrentPage((prev) =>
      prev < pages.length - 1 ? prev + 1 : prev
    );
  };

  const prevPage = (): void => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToPage = (index: number): void => {
    setCurrentPage(index);
  };

  const goToPageById = (id: string): void => {
    const index = pages.findIndex((p) => p.id === id);
    if (index !== -1) setCurrentPage(index);
  };

  return (
    <div className={styles.wrapper}>
      {/* Book */}
      <div
        className={`${styles.book} w-full max-w-4xl mx-auto px-2 sm:px-4 md:px-0 space-y-4 sm:space-y-6`}
      >
        {pages.map((page, index) => (
          <div
            key={page.id}
            className={`${styles.page} ${
              index < currentPage ? styles.flipped : ""
            }`}
            style={{ zIndex: pages.length - index }}
          >
            <div
              className={`${styles.front} ${
                isResponsivePage(page.id)
                  ? "p-4 sm:p-6 md:p-8 text-sm sm:text-base md:text-lg"
                  : ""
              }`}
            >
              {page.content}
            </div>
            <div className={styles.back}>Back {index}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div
        className={`${styles.controls} flex justify-center gap-2 sm:gap-4 mt-4`}
      >
        <button className="px-3 py-1 border rounded" onClick={prevPage}>
          Previous
        </button>
        <button className="px-3 py-1 border rounded" onClick={nextPage}>
          Next
        </button>
      </div>

      {/* Bottom Navigation */}
      <div
        className={`${styles.nav} flex justify-center flex-wrap gap-2 mt-4`}
      >
        {pages.map((page, index) => (
          <button
            key={page.id}
            onClick={() => goToPage(index)}
            className={`${styles.navItem} px-2 py-1 border rounded ${
              currentPage === index ? styles.active : ""
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}