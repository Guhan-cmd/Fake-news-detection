import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Clock, ExternalLink, ShieldAlert, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';
import { fetchAnalyzedLiveNews, fetchLiveNews } from '../api/newsApi';
import type { AnalyzedLiveNewsArticle, LiveNewsArticle } from '../types';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import SectionHeading from '../components/ui/SectionHeading';

const LiveNews = () => {
  const [articles, setArticles] = useState<LiveNewsArticle[]>([]);
  const [analyzedArticles, setAnalyzedArticles] = useState<AnalyzedLiveNewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'headlines' | 'analyzed'>('analyzed');

  useEffect(() => {
    const loadNews = async () => {
      try {
        const [liveData, analyzedData] = await Promise.all([fetchLiveNews(), fetchAnalyzedLiveNews()]);
        
        if (Array.isArray(liveData.articles)) {
          setArticles(liveData.articles);
        }

        if (Array.isArray(analyzedData.articles)) {
          setAnalyzedArticles(analyzedData.articles);
        }
      } catch (err) {
        setError('Failed to load news headlines.');
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Live News"
        title="Stream breaking stories into your AI detection layer"
        action={
          <div className="rounded-full border border-white/10 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setMode('analyzed')}
              className={`rounded-full px-4 py-2 text-sm transition ${mode === 'analyzed' ? 'bg-indigo-500/20 text-indigo-200' : 'text-slate-400'}`}
            >
              AI View
            </button>
            <button
              type="button"
              onClick={() => setMode('headlines')}
              className={`rounded-full px-4 py-2 text-sm transition ${mode === 'headlines' ? 'bg-indigo-500/20 text-indigo-200' : 'text-slate-400'}`}
            >
              Headlines
            </button>
          </div>
        }
      />

      {error && <div className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4 text-red-300">{error}</div>}

      {loading ? (
        <GlassCard glow="indigo" className="p-8">
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-56 animate-pulse rounded-[24px] bg-white/6" />
            ))}
          </div>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {mode === 'analyzed'
            ? analyzedArticles.map((article, index) => <ArticleCard key={`${article.title}-${index}`} article={article} index={index} />)
            : articles.map((article, index) => <ArticleCard key={`${article.title}-${index}`} article={article} index={index} />)}
        </div>
      )}
    </div>
  );
};

const ArticleCard = ({
  article,
  index,
}: {
  article: LiveNewsArticle | AnalyzedLiveNewsArticle;
  index: number;
}) => {
  const navigate = useNavigate();
  const analyzed = isAnalyzedArticle(article);
  const isFake = analyzed && article.analysis.prediction.toLowerCase() === 'fake';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <GlassCard className="group h-full overflow-hidden p-0">
        {article.urlToImage && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={article.urlToImage}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs text-slate-200">
              <Sparkles className="h-3 w-3 text-indigo-300" />
              {article.source.name}
            </div>
          </div>
        )}

        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.26em] text-slate-500">
            <span>Live Feed</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {new Date(article.publishedAt).toLocaleDateString()}
            </span>
          </div>

          <h3 className="mt-4 line-clamp-2 text-xl font-semibold text-white">{article.title}</h3>
          <p className="mt-3 line-clamp-4 text-sm leading-7 text-slate-400">
            {article.description || 'No description available for this article.'}
          </p>

          {analyzed && (
            <div
              className={`mt-5 rounded-[24px] border p-4 ${
                isFake ? 'border-red-400/20 bg-red-500/10' : 'border-emerald-400/20 bg-emerald-500/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${isFake ? 'text-red-300' : 'text-emerald-300'}`}>
                  {isFake ? <ShieldAlert className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                  {article.analysis.prediction}
                </div>
                <span className="text-sm font-semibold text-white">{(article.analysis.confidence * 100).toFixed(0)}%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/8">
                <div
                  className={`h-full rounded-full ${isFake ? 'bg-red-400' : 'bg-emerald-400'}`}
                  style={{ width: `${article.analysis.confidence * 100}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 pt-2">
            <span className="text-sm text-slate-500">{analyzed ? `Risk ${article.analysis.risk_level}` : 'Open article source'}</span>
            {analyzed ? (
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <GlowButton variant={isFake ? 'danger' : 'success'} icon={<ExternalLink className="h-4 w-4" />}>
                  Read Source
                </GlowButton>
              </a>
            ) : (
              <GlowButton 
                variant="ghost" 
                icon={<Wand2 className="h-4 w-4" />}
                onClick={() => navigate('/analyze', { state: { textToAnalyze: `${article.title}\n\n${article.description || ''}` } })}
              >
                Analyze
              </GlowButton>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

const isAnalyzedArticle = (article: LiveNewsArticle | AnalyzedLiveNewsArticle): article is AnalyzedLiveNewsArticle =>
  'analysis' in article && article.analysis !== null && article.analysis !== undefined;

export default LiveNews;
