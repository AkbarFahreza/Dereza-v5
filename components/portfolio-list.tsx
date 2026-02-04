"use client";

import { usePortfolios } from "@/context/PortfolioContext";

export default function PortfolioList() {
  const { filteredPortfolios } = usePortfolios();

  if (filteredPortfolios.length === 0) {
    return (
      <p className="text-gray-500 italic mt-8">
        No projects found in this category.
      </p>
    );
  }
  console.log(filteredPortfolios);
  return (
    <section
      id="portfolio-section"
      className="relative before:content=[''] before:w-screen before:-z-50 py-20 lg:py-20 pt-10 pb-40 before:h-full before:bg-secondary-dark  before:top-1/2 before:left-1/2 overflow-visible before:absolute before:-translate-1/2 w-full  bg-secondary-dark  lg:min-h-197.5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPortfolios.map((item) => (
          <a
            key={item.id}
            href={item.project_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gray-100 overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.project_name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-bold text-lg mb-2">{item.project_name}</h3>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-3">
                {item.categories?.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {/* Linked Partner (If exists) */}
              {item.partnerships && (
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                  <img
                    src={item.partnerships.avatar}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="text-xs text-gray-500 font-medium">
                    {item.partnerships.partner_name}
                  </span>
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
