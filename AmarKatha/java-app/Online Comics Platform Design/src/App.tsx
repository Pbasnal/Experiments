import { useState } from 'react'

const NAV_LINKS = ['Browse', 'Rankings', 'New Releases', 'Languages', 'Creators']

const GENRES = ['All', 'Action', 'Drama', 'Folklore', 'Mythology', 'Thriller', 'Romance', 'Horror', 'Sci-Fi', 'Slice of Life']

const LANGUAGES = [
  { code: 'HI', name: 'Hindi', script: 'हिन्दी', count: 342 },
  { code: 'BN', name: 'Bengali', script: 'বাংলা', count: 218 },
  { code: 'TA', name: 'Tamil', script: 'தமிழ்', count: 187 },
  { code: 'MR', name: 'Marathi', script: 'मराठी', count: 156 },
  { code: 'TE', name: 'Telugu', script: 'తెలుగు', count: 134 },
  { code: 'KN', name: 'Kannada', script: 'ಕನ್ನಡ', count: 112 },
  { code: 'ML', name: 'Malayalam', script: 'മലയാളം', count: 98 },
  { code: 'EN', name: 'English', script: 'English', count: 423 },
]

const FEATURED_COMIC = {
  title: 'Aranyak Chronicles',
  subtitle: 'वन के रहस्य',
  genre: 'Folklore · Adventure',
  language: 'Hindi',
  author: 'Meera Dasgupta',
  episodes: 47,
  readers: '128K',
  rating: 4.9,
  description: 'Deep in the ancient forests of Chhattisgarh, a forest ranger discovers her grandmother was no ordinary woman — she was the last keeper of a pact between humans and the spirits of the wild. A generational saga told through ink and memory.',
  tags: ['Folklore', 'Female Lead', 'Nature', 'Mystery'],
  cover: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=800&fit=crop&auto=format',
}

const TRENDING = [
  {
    id: 1,
    title: 'Paan Singh Tomar: The Untold',
    author: 'Rajan Mehrotra',
    genre: 'Drama',
    language: 'Hindi',
    episodes: 32,
    readers: '89K',
    cover: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=300&h=400&fit=crop&auto=format',
    isNew: false,
    rank: 1,
  },
  {
    id: 2,
    title: 'Kolkata Noir',
    author: 'Subhashree Roy',
    genre: 'Thriller',
    language: 'Bengali',
    episodes: 18,
    readers: '67K',
    cover: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=400&fit=crop&auto=format',
    isNew: true,
    rank: 2,
  },
  {
    id: 3,
    title: 'The Mahabharata Remix',
    author: 'Arjun Krishnamurthy',
    genre: 'Mythology',
    language: 'English',
    episodes: 63,
    readers: '203K',
    cover: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=400&fit=crop&auto=format',
    isNew: false,
    rank: 3,
  },
  {
    id: 4,
    title: 'Chennai 2047',
    author: 'Kavitha Sundaram',
    genre: 'Sci-Fi',
    language: 'Tamil',
    episodes: 24,
    readers: '54K',
    cover: 'https://images.unsplash.com/photo-1462899006636-339e08d1844e?w=300&h=400&fit=crop&auto=format',
    isNew: true,
    rank: 4,
  },
  {
    id: 5,
    title: 'Maratha Rani',
    author: 'Priya Joglekar',
    genre: 'Historical',
    language: 'Marathi',
    episodes: 41,
    readers: '76K',
    cover: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=300&h=400&fit=crop&auto=format',
    isNew: false,
    rank: 5,
  },
  {
    id: 6,
    title: 'Gully Ghosts',
    author: 'Vikram Anand',
    genre: 'Horror',
    language: 'Hindi',
    episodes: 12,
    readers: '38K',
    cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=400&fit=crop&auto=format',
    isNew: true,
    rank: 6,
  },
]

const CREATORS = [
  {
    name: 'Meera Dasgupta',
    location: 'Bhopal, MP',
    comics: 3,
    readers: '128K',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&auto=format',
    bio: 'Self-taught artist and folklore researcher. Writes stories rooted in Chhattisgarhi oral traditions.',
    tags: ['Folklore', 'Mythology'],
  },
  {
    name: 'Rajan Mehrotra',
    location: 'Lucknow, UP',
    comics: 5,
    readers: '89K',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format',
    bio: 'Former journalist turned comic creator. Believes every news headline hides an untold story.',
    tags: ['Drama', 'Crime'],
  },
  {
    name: 'Kavitha Sundaram',
    location: 'Chennai, TN',
    comics: 2,
    readers: '54K',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&auto=format',
    bio: 'Engineer by day. Builds dystopian Tamil futures by night. Chennai 2047 is her debut series.',
    tags: ['Sci-Fi', 'Speculative'],
  },
]

const MANIFESTO_POINTS = [
  { icon: '✍', title: 'Story First', body: 'We believe a great story transcends its medium. No art style is too rough, no idea too regional.' },
  { icon: '🗺', title: 'Every Language', body: 'India has 22 official languages and hundreds of dialects. Every one of them deserves its comics.' },
  { icon: '⚡', title: 'Creator-Owned', body: 'You made it, you own it. Always. We are a platform, not a publisher.' },
  { icon: '📖', title: 'Free to Read', body: 'Core chapters are always free. Readers choose to support creators directly.' },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-3 h-3 ${i <= Math.floor(rating) ? 'text-[#e8860a]' : 'text-[#2e2b25]'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
      <span className="text-xs text-[#6b6558] ml-1">{rating}</span>
    </div>
  )
}

function ComicCard({ comic, showRank = false }: { comic: typeof TRENDING[0]; showRank?: boolean }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="group relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`relative overflow-hidden bg-[#1c1a16] transition-all duration-300 ${hovered ? 'panel-border -translate-x-[3px] -translate-y-[3px]' : ''}`}>
        <img
          src={comic.cover}
          alt={comic.title}
          className="w-full aspect-[3/4] object-cover"
          style={{ filter: hovered ? 'brightness(0.7)' : 'brightness(0.9)' }}
        />
        {comic.isNew && (
          <span className="absolute top-2 left-2 bg-[#e8860a] text-[#0f0d0a] text-[10px] font-semibold px-2 py-0.5 tracking-widest uppercase">
            New
          </span>
        )}
        {showRank && (
          <div className="absolute top-2 right-2 font-display text-4xl font-black text-white opacity-30 leading-none">
            {comic.rank}
          </div>
        )}
        <div className={`absolute inset-0 flex flex-col justify-end p-3 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <span className="text-[10px] text-[#e8860a] tracking-widest uppercase font-medium">{comic.genre} · {comic.language}</span>
          <div className="text-xs text-[#f5f0e8] mt-1">{comic.episodes} episodes · {comic.readers} readers</div>
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <h3 className="font-display text-[#f5f0e8] text-sm font-semibold leading-snug line-clamp-2">{comic.title}</h3>
        <p className="text-[11px] text-[#6b6558] mt-0.5">{comic.author}</p>
      </div>
    </div>
  )
}

function CreatorCard({ creator }: { creator: typeof CREATORS[0] }) {
  return (
    <div className="border border-[#2e2b25] hover:border-[#e8860a] transition-colors duration-300 p-6 bg-[#1c1a16] group">
      <div className="flex gap-4 items-start">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="w-14 h-14 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-[#f5f0e8] font-bold text-lg leading-tight">{creator.name}</h3>
          <p className="text-xs text-[#6b6558] mt-0.5">{creator.location}</p>
          <div className="flex gap-3 mt-2 text-xs text-[#e8860a]">
            <span>{creator.comics} series</span>
            <span>·</span>
            <span>{creator.readers} readers</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-[#6b6558] mt-4 leading-relaxed">{creator.bio}</p>
      <div className="flex gap-2 mt-4 flex-wrap">
        {creator.tags.map(tag => (
          <span key={tag} className="text-[10px] border border-[#2e2b25] text-[#6b6558] px-2 py-0.5 tracking-widest uppercase">{tag}</span>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [activeGenre, setActiveGenre] = useState('All')
  const [menuOpen, setMenuOpen] = useState(false)

  const filteredComics = activeGenre === 'All'
    ? TRENDING
    : TRENDING.filter(c => c.genre === activeGenre)

  return (
    <div className="min-h-screen bg-[#0f0d0a] font-body overflow-x-hidden">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#2e2b25] bg-[#0f0d0a]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#e8860a] flex items-center justify-center">
              <span className="text-[#0f0d0a] font-display font-black text-xs">K</span>
            </div>
            <span className="font-display font-bold text-[#f5f0e8] text-lg tracking-tight">Kahani</span>
            <span className="text-[#e8860a] font-script text-base ml-1 leading-none">कहानी</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link} href="#" className="text-sm text-[#6b6558] hover:text-[#f5f0e8] transition-colors duration-200 tracking-wide">
                {link}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-[#6b6558] hover:text-[#f5f0e8] transition-colors px-3 py-1.5">Sign In</button>
            <button className="text-sm bg-[#e8860a] text-[#0f0d0a] font-semibold px-4 py-1.5 hover:bg-[#c9600a] transition-colors">
              Start Creating
            </button>
          </div>

          <button
            className="md:hidden text-[#6b6558] hover:text-[#f5f0e8]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#2e2b25] bg-[#0f0d0a] px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <a key={link} href="#" className="text-sm text-[#6b6558]">{link}</a>
            ))}
            <button className="text-sm bg-[#e8860a] text-[#0f0d0a] font-semibold px-4 py-2 self-start">Start Creating</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-14 relative overflow-hidden">
        <div className="halftone absolute inset-0 opacity-50" />
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative">
          <div className="grid md:grid-cols-[1fr_360px] gap-12 lg:gap-20 items-center">

            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-[#e8860a]" />
                <span className="text-[11px] text-[#e8860a] tracking-[0.25em] uppercase font-medium">Editor's Pick · This Week</span>
              </div>

              <h1 className="font-display font-black text-[#f5f0e8] leading-[0.92] tracking-tight">
                <span className="block text-6xl sm:text-7xl lg:text-8xl">{FEATURED_COMIC.title}</span>
                <span className="block text-3xl sm:text-4xl text-[#e8860a] font-light mt-2 font-script">
                  {FEATURED_COMIC.subtitle}
                </span>
              </h1>

              <div className="flex items-center gap-3 mt-6 mb-4">
                <span className="text-xs text-[#6b6558] tracking-widest uppercase">{FEATURED_COMIC.genre}</span>
                <span className="w-1 h-1 rounded-full bg-[#2e2b25]" />
                <span className="text-xs text-[#6b6558]">{FEATURED_COMIC.language}</span>
                <span className="w-1 h-1 rounded-full bg-[#2e2b25]" />
                <StarRating rating={FEATURED_COMIC.rating} />
              </div>

              <p className="text-[#6b6558] text-base leading-relaxed max-w-lg">
                {FEATURED_COMIC.description}
              </p>

              <div className="flex items-center gap-2 mt-4 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop&auto=format"
                  alt={FEATURED_COMIC.author}
                  className="w-7 h-7 object-cover grayscale"
                />
                <span className="text-sm text-[#f5f0e8]">{FEATURED_COMIC.author}</span>
                <span className="text-xs text-[#2e2b25]">·</span>
                <span className="text-xs text-[#6b6558]">{FEATURED_COMIC.episodes} episodes · {FEATURED_COMIC.readers} readers</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {FEATURED_COMIC.tags.map(tag => (
                  <span key={tag} className="text-[10px] border border-[#e8860a]/30 text-[#e8860a] px-3 py-1 tracking-widest uppercase">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button className="bg-[#e8860a] text-[#0f0d0a] font-semibold px-8 py-3 hover:bg-[#c9600a] transition-colors text-sm tracking-wide">
                  Read Free
                </button>
                <button className="border border-[#2e2b25] text-[#6b6558] px-6 py-3 hover:border-[#f5f0e8] hover:text-[#f5f0e8] transition-colors text-sm">
                  Save for Later
                </button>
              </div>
            </div>

            {/* Cover */}
            <div className="relative hidden md:block">
              <div className="absolute -inset-4 halftone opacity-30" />
              <div className="relative panel-border">
                <img
                  src={FEATURED_COMIC.cover}
                  alt={FEATURED_COMIC.title}
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0d0a]/30 to-transparent" />
              </div>
              {/* floating stat */}
              <div className="absolute -bottom-4 -left-6 bg-[#e8860a] text-[#0f0d0a] px-4 py-3">
                <div className="font-display font-black text-2xl leading-none">{FEATURED_COMIC.readers}</div>
                <div className="text-[10px] font-medium tracking-widest uppercase mt-0.5">Readers</div>
              </div>
            </div>
          </div>
        </div>

        {/* bottom rule */}
        <div className="border-t border-[#1c1a16]" />
      </section>

      {/* LANGUAGE BAR */}
      <section className="border-b border-[#1c1a16] overflow-x-auto">
        <div className="max-w-7xl mx-auto px-6 flex items-stretch gap-0 min-w-max md:min-w-0">
          <div className="flex-shrink-0 flex items-center pr-6 text-[10px] text-[#2e2b25] tracking-widest uppercase font-medium py-4 border-r border-[#1c1a16] mr-6">
            Read in
          </div>
          {LANGUAGES.map((lang, i) => (
            <button
              key={lang.code}
              className={`flex-shrink-0 flex flex-col items-center py-4 px-5 border-r border-[#1c1a16] hover:bg-[#1c1a16] transition-colors group ${i === 0 ? 'bg-[#1c1a16]' : ''}`}
            >
              <span className={`font-script text-lg leading-none ${i === 0 ? 'text-[#e8860a]' : 'text-[#f5f0e8] group-hover:text-[#e8860a]'} transition-colors`}>
                {lang.script}
              </span>
              <span className="text-[9px] text-[#2e2b25] mt-1 tracking-widest uppercase">{lang.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* TRENDING */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-px bg-[#e8860a]" />
              <span className="text-[11px] text-[#e8860a] tracking-[0.25em] uppercase font-medium">Trending Now</span>
            </div>
            <h2 className="font-display text-[#f5f0e8] text-4xl font-bold">What India is Reading</h2>
          </div>

          {/* Genre filter */}
          <div className="flex gap-2 flex-wrap">
            {GENRES.map(genre => (
              <button
                key={genre}
                onClick={() => setActiveGenre(genre)}
                className={`text-[11px] px-3 py-1.5 tracking-wide transition-colors ${
                  activeGenre === genre
                    ? 'bg-[#e8860a] text-[#0f0d0a] font-semibold'
                    : 'border border-[#2e2b25] text-[#6b6558] hover:border-[#6b6558] hover:text-[#f5f0e8]'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {(filteredComics.length > 0 ? filteredComics : TRENDING).map(comic => (
            <ComicCard key={comic.id} comic={comic} showRank />
          ))}
        </div>
      </section>

      {/* MANIFESTO BANNER */}
      <section className="bg-[#e8860a] relative overflow-hidden">
        <div className="halftone absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.3) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
            <div>
              <h2 className="font-display font-black text-[#0f0d0a] text-5xl leading-tight">
                Comics for<br/>Every<br/>Bharat
              </h2>
              <p className="text-[#0f0d0a]/60 text-sm mt-4 leading-relaxed">
                The best stories aren't drawn in studios — they're written in lanes, tea stalls, and midnight buses.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {MANIFESTO_POINTS.map(point => (
                <div key={point.title} className="border-t-2 border-[#0f0d0a]/20 pt-4">
                  <div className="text-2xl mb-2">{point.icon}</div>
                  <h3 className="font-display font-bold text-[#0f0d0a] text-lg">{point.title}</h3>
                  <p className="text-[#0f0d0a]/60 text-sm mt-1 leading-relaxed">{point.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREATORS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-px bg-[#e8860a]" />
              <span className="text-[11px] text-[#e8860a] tracking-[0.25em] uppercase font-medium">Creator Spotlight</span>
            </div>
            <h2 className="font-display text-[#f5f0e8] text-4xl font-bold">Voices Behind the Ink</h2>
          </div>
          <a href="#" className="text-sm text-[#6b6558] hover:text-[#e8860a] transition-colors hidden sm:block">
            View all creators →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CREATORS.map(creator => (
            <CreatorCard key={creator.name} creator={creator} />
          ))}
        </div>
      </section>

      {/* STATS BAND */}
      <section className="border-y border-[#1c1a16] bg-[#0f0d0a]">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { n: '1,670+', label: 'Comics Published' },
            { n: '8', label: 'Regional Languages' },
            { n: '420K', label: 'Monthly Readers' },
            { n: '₹0', label: 'To Start Publishing' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-black text-[#e8860a] text-4xl sm:text-5xl leading-none">{stat.n}</div>
              <div className="text-[11px] text-[#6b6558] mt-2 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* RECENTLY ADDED */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-px bg-[#e8860a]" />
              <span className="text-[11px] text-[#e8860a] tracking-[0.25em] uppercase font-medium">Fresh Off The Press</span>
            </div>
            <h2 className="font-display text-[#f5f0e8] text-4xl font-bold">New This Week</h2>
          </div>
          <a href="#" className="text-sm text-[#6b6558] hover:text-[#e8860a] transition-colors hidden sm:block">
            See all new releases →
          </a>
        </div>

        <div className="grid gap-0 divide-y divide-[#1c1a16]">
          {TRENDING.filter(c => c.isNew).map(comic => (
            <div key={comic.id} className="flex items-center gap-5 py-5 group hover:bg-[#1c1a16] -mx-6 px-6 transition-colors cursor-pointer">
              <img
                src={comic.cover}
                alt={comic.title}
                className="w-12 h-16 object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] bg-[#e8860a] text-[#0f0d0a] font-semibold px-1.5 py-0.5 tracking-widest uppercase">New</span>
                  <span className="text-[10px] text-[#6b6558] tracking-widest uppercase">{comic.genre}</span>
                </div>
                <h3 className="font-display text-[#f5f0e8] font-bold text-base leading-snug group-hover:text-[#e8860a] transition-colors">
                  {comic.title}
                </h3>
                <p className="text-xs text-[#6b6558] mt-0.5">{comic.author} · {comic.language}</p>
              </div>
              <div className="text-right flex-shrink-0 hidden sm:block">
                <div className="text-sm text-[#f5f0e8]">{comic.readers}</div>
                <div className="text-[10px] text-[#6b6558]">readers</div>
              </div>
              <svg className="w-4 h-4 text-[#2e2b25] group-hover:text-[#e8860a] transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#1c1a16] relative overflow-hidden">
        <div className="halftone absolute inset-0" />
        <div className="max-w-7xl mx-auto px-6 py-24 relative text-center">
          <span className="text-[11px] text-[#e8860a] tracking-[0.25em] uppercase font-medium">For Creators</span>
          <h2 className="font-display font-black text-[#f5f0e8] text-5xl sm:text-6xl mt-4 leading-tight max-w-2xl mx-auto">
            Your story deserves to be read
          </h2>
          <p className="text-[#6b6558] mt-6 max-w-lg mx-auto text-base leading-relaxed">
            Kahani is built for writers, artists, and storytellers from every corner of India. Publish in your language, find your audience, keep your rights.
          </p>
          <div className="flex gap-4 justify-center mt-10 flex-wrap">
            <button className="bg-[#e8860a] text-[#0f0d0a] font-semibold px-10 py-4 hover:bg-[#c9600a] transition-colors text-sm tracking-wide">
              Start Publishing Free
            </button>
            <button className="border border-[#2e2b25] text-[#6b6558] px-8 py-4 hover:border-[#f5f0e8] hover:text-[#f5f0e8] transition-colors text-sm">
              Read the Manifesto
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#1c1a16] bg-[#0a0908]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-[#e8860a] flex items-center justify-center">
                  <span className="text-[#0f0d0a] font-display font-black text-xs">K</span>
                </div>
                <span className="font-display font-bold text-[#f5f0e8] text-lg">Kahani</span>
              </div>
              <p className="text-xs text-[#2e2b25] leading-relaxed">
                The home for Indian comics. Every language. Every story.
              </p>
            </div>
            {[
              { title: 'Platform', links: ['Browse Comics', 'Rankings', 'New Releases', 'Languages'] },
              { title: 'Creators', links: ['Start Publishing', 'Creator Guide', 'Community', 'Monetization'] },
              { title: 'Company', links: ['About Us', 'Blog', 'Press', 'Contact'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-[10px] text-[#2e2b25] tracking-widest uppercase font-medium mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-xs text-[#6b6558] hover:text-[#f5f0e8] transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[#1c1a16] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-[#2e2b25]">© 2026 Kahani. Made with love in India 🇮🇳</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Guidelines'].map(l => (
                <a key={l} href="#" className="text-[11px] text-[#2e2b25] hover:text-[#6b6558] transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
