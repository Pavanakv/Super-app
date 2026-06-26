import { useEffect, useRef, useState } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200";

const FALLBACK_ARTICLES = [
  {
    title: "Want to climb Mount Everest?",
    description:
      "In the years since human beings first reached the summit of Mount Everest in 1953, climbing the world's highest mountain has changed dramatically. Today, hundreds of mountaineers manage the feat thanks to modern technology and commercial expeditions.",
    image:
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200",
    source: { name: "Sample News" },
    publishedAt: new Date().toISOString(),
    url: "#",
  },
  {
    title: "Artificial Intelligence continues to reshape industries",
    description:
      "Businesses around the globe are adopting AI-powered solutions to improve productivity, automate workflows and provide better customer experiences.",
    image: FALLBACK_IMAGE,
    source: { name: "Sample News" },
    publishedAt: new Date().toISOString(),
    url: "#",
  },
  {
    title: "Global markets react to latest economic updates",
    description:
      "Investors continue to monitor inflation, interest rates and international trade as global markets experience moderate volatility.",
    image: FALLBACK_IMAGE,
    source: { name: "Sample News" },
    publishedAt: new Date().toISOString(),
    url: "#",
  },
];

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [usingFallback, setUsingFallback] = useState(false);

  const intervalRef = useRef();

  useEffect(() => {
    let cancelled = false;

    const loadNews = async () => {
      try {
        const result = await Promise.race([
          fetchTopHeadlines("general"),
          new Promise((resolve) =>
            setTimeout(() => resolve("timeout"), 2000)
          ),
        ]);

        if (cancelled) return;

        if (
          result === "timeout" ||
          !Array.isArray(result) ||
          result.length === 0
        ) {
          setArticles(FALLBACK_ARTICLES);
          setUsingFallback(true);
        } else {
          setArticles(result);
        }
      } catch {
        if (!cancelled) {
          setArticles(FALLBACK_ARTICLES);
          setUsingFallback(true);
        }
      }
    };

    loadNews();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (articles.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(intervalRef.current);
  }, [articles]);

  if (!articles.length) {
    return (
      <div className="h-[535px] rounded-3xl bg-white shadow-xl flex items-center justify-center">
        Loading News...
      </div>
    );
  }

  const article = articles[index];

  const date = new Date(article.publishedAt).toLocaleDateString();

  const time = new Date(article.publishedAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="h-[535px] overflow-hidden rounded-3xl bg-white shadow-xl flex flex-col"
    >
      <div className="relative h-[260px]">
        <img
          src={article.image || FALLBACK_IMAGE}
          alt={article.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h2 className="text-[18px] font-bold leading-7 line-clamp-3">
            {article.title}
          </h2>

          <p className="mt-2 text-sm">
            {date} | {time}
          </p>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between">
        <p className="text-[15px] leading-7 text-gray-700 line-clamp-8">
          {article.description ||
            article.content ||
            "No description available."}
        </p>

        <p className="mt-4 text-green-600 font-semibold">
          {article.source?.name}
          {usingFallback && (
            <span className="ml-2 text-gray-400 font-normal">(sample)</span>
          )}
        </p>
      </div>
    </a>
  );
};

export default NewsWidget;