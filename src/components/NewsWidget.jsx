import { useEffect, useRef, useState } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const loadNews = async () => {
      try {
        const data = await fetchTopHeadlines("general");

        if (!cancelled) {
          setArticles(data || []);
          setLoading(false);
        }
      } catch (err) {
        console.log(err);
        if (!cancelled) setLoading(false);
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
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [articles]);

  if (loading) {
    return (
      <div className="h-[430px] rounded-3xl bg-white flex items-center justify-center shadow-xl">
        Loading News...
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="h-[430px] rounded-3xl bg-white flex items-center justify-center shadow-xl">
        No News Found
      </div>
    );
  }

  const article = articles[index];

  const date = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString()
    : "";

  const time = article.publishedAt
    ? new Date(article.publishedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="h-[430px] rounded-3xl overflow-hidden bg-white shadow-xl flex flex-col"
    >
      {/* Image */}
      <div className="relative h-[190px] flex-shrink-0">
        <img
          src={article.image || FALLBACK_IMAGE}
          alt={article.title}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.src = FALLBACK_IMAGE;
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h2 className="text-xl font-bold line-clamp-3">
            {article.title}
          </h2>

          <p className="text-xs mt-2">
            {date} | {time}
          </p>
        </div>
      </div>

      {/* Fixed content area */}
      <div className="flex-1 p-5 overflow-hidden">
        <p
          className="text-gray-700 text-sm leading-6 overflow-hidden"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 6,
            WebkitBoxOrient: "vertical",
          }}
        >
          {article.description || article.content || "No description available."}
        </p>

        <p className="mt-4 text-green-600 text-sm font-semibold">
          {article.source?.name}
        </p>
      </div>
    </a>
  );
};

export default NewsWidget;