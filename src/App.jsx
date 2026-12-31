import { useEffect, useMemo, useRef, useState } from 'react'
import kalahamsaLogo from './assets/kalahamsa-logo.png'
import video1 from './assets/videos/video1.mp4'
import video2 from './assets/videos/video2.mp4'
import saareegamaImg from './assets/collections/saareegama.jpg'
import kundanapuBommaImg from './assets/collections/kundanapu-bomma.jpg'
import modernWomenImg from './assets/collections/21st-century-women.jpg'
import {
  ABOUT_STUDIO,
  ALL_PRODUCTS,
  ANNOUNCEMENTS,
  EXPLORE_COLLECTIONS,
  FAQS,
  MEGA_MENUS,
  TESTIMONIALS,
  formatINR,
} from './data/catalog'
import './App.css'

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SHOP', href: '#shop', hasMega: true },
  { label: 'COLLECTIONS', href: '#collections', hasMega: true },
  { label: 'CONTACT', href: '#contact' },
]

const SEARCH_PLACEHOLDERS = [
  'Search Kanchipuram sarees...',
  'Search bridal lehengas...',
  'Search Chanderi anarkalis...',
  'Search festive sets...',
]

const AVAILABLE_COUPONS = [
  {
    code: 'KALAHAMSA15',
    title: 'Flat 15% Off',
    desc: 'Valid on all bridal & festive couture',
  },
  {
    code: 'SILK1000',
    title: 'Extra ₹1,000 Off',
    desc: 'Valid on handloom orders above ₹14,999',
  },
]

const CURRENT_YEAR = new Date().getFullYear()

function RollText({ text }) {
  return (
    <span className="roll-text-wrap" aria-hidden="true">
      <span className="roll-text-inner">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  )
}

function getDiscountPercent(originalPrice, price) {
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

function ProductGridSection({
  id,
  eyebrow,
  title,
  description,
  products,
  columns = 3,
  onAddToCart,
  onViewProduct,
  onViewAll,
}) {
  return (
    <section id={id} className="products-section">
      <div className="section-header-left">
        <div>
          <span className="collections-eyebrow">{eyebrow}</span>
          <h2 className="collections-title">{title}</h2>
        </div>
        <div className="section-header-right">
          {description && (
            <p className="section-header-desc">{description}</p>
          )}
          <button
            type="button"
            className="btn-view-all roll-btn"
            onClick={onViewAll}
            aria-label="View All"
          >
            <RollText text="View All" />
          </button>
        </div>
      </div>

      <div className={`products-grid${columns === 4 ? ' products-grid-4' : ''}`}>
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-media">
              <img
                src={product.image}
                alt={product.name}
                className="product-media-img"
                onClick={() => onViewProduct(product.id)}
              />
              {product.video && (
                <video
                  className="product-media-video"
                  src={product.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onClick={() => onViewProduct(product.id)}
                />
              )}
              <button
                type="button"
                className="product-view-btn roll-btn"
                onClick={() => onViewProduct(product.id)}
                aria-label={`View details for ${product.name}`}
              >
                <RollText text="VIEW DETAILS" />
              </button>
            </div>

            <div className="product-info">
              <span className="product-kicker-small">{product.collection}</span>
              <div className="product-title-row">
                <h3
                  className="product-name product-name-clickable"
                  onClick={() => onViewProduct(product.id)}
                >
                  {product.name}
                </h3>

                <div
                  className="product-rating-inline-row"
                  aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5Z" />
                  </svg>
                  <span className="product-rating-score">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="product-rating-count">
                    ({product.reviewCount})
                  </span>
                </div>
              </div>

              <div className="product-prices">
                <span className="product-price">
                  {formatINR(product.price)}
                </span>
                <span className="product-price-old">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="product-save-text">
                  Save {formatINR(product.originalPrice - product.price)}
                </span>
                <span className="product-discount-pill">
                  {getDiscountPercent(product.originalPrice, product.price)}% OFF
                </span>
              </div>

              <button
                type="button"
                className="btn-add-cart-outline roll-btn"
                onClick={() => onAddToCart(product.id)}
                aria-label={`Add ${product.name} to cart`}
              >
                <RollText text="Add to Cart" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [view, setView] = useState('home')
  const [activeCollection, setActiveCollection] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [selectedProductId, setSelectedProductId] = useState(ALL_PRODUCTS[0].id)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedSwatch, setSelectedSwatch] = useState(0)
  const [pdpSlideIdx, setPdpSlideIdx] = useState(0)
  const [productQty, setProductQty] = useState(1)

  const [openDropdown, setOpenDropdown] = useState(null)
  const [lastMegaKey, setLastMegaKey] = useState('SHOP')
  const [hoveredCollectionId, setHoveredCollectionId] = useState('regular-wear')
  const [megaFeaturedIdx, setMegaFeaturedIdx] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [typedPlaceholder, setTypedPlaceholder] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [cartItems, setCartItems] = useState([
    { productId: 'bs-1', size: 'With Custom Blouse', qty: 1 },
  ])
  const [wishlistIds, setWishlistIds] = useState(['bs-2', 'na-1'])
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [couponListOpen, setCouponListOpen] = useState(false)
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState('')

  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [heroSlide, setHeroSlide] = useState(0)
  const [openFaqIndex, setOpenFaqIndex] = useState(null)
  const [openPdpAccordion, setOpenPdpAccordion] = useState(null)
  const searchInputRef = useRef(null)

  useEffect(() => {
    if (view !== 'home') return undefined
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev === 0 ? 1 : 0))
    }, 3500)
    return () => clearInterval(timer)
  }, [view])

  useEffect(() => {
    let phraseIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timeoutId

    const tick = () => {
      const currentPhrase = SEARCH_PLACEHOLDERS[phraseIndex]

      if (!isDeleting) {
        charIndex += 1
        setTypedPlaceholder(currentPhrase.slice(0, charIndex))
        if (charIndex === currentPhrase.length) {
          isDeleting = true
          timeoutId = setTimeout(tick, 1400)
          return
        }
        timeoutId = setTimeout(tick, 65)
      } else {
        charIndex -= 1
        setTypedPlaceholder(currentPhrase.slice(0, charIndex))
        if (charIndex === 0) {
          isDeleting = false
          phraseIndex = (phraseIndex + 1) % SEARCH_PLACEHOLDERS.length
          timeoutId = setTimeout(tick, 300)
          return
        }
        timeoutId = setTimeout(tick, 35)
      }
    }

    timeoutId = setTimeout(tick, 200)
    return () => clearTimeout(timeoutId)
  }, [])

  const bestSellers = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.category === 'best-sellers').slice(0, 4),
    [],
  )

  const newArrivals = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.category === 'new-arrivals').slice(0, 4),
    [],
  )

  const collectionProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const filtered = ALL_PRODUCTS.filter((p) => {
      const matchesTab =
        activeCollection === 'all' ||
        p.category === activeCollection ||
        p.collectionId === activeCollection
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.collection.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query)
      return matchesTab && matchesQuery
    })

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'rating') {
      return [...filtered].sort((a, b) => b.rating - a.rating)
    }
    return filtered
  }, [activeCollection, searchQuery, sortBy])

  const selectedProduct = useMemo(
    () =>
      ALL_PRODUCTS.find((p) => p.id === selectedProductId) || ALL_PRODUCTS[0],
    [selectedProductId],
  )

  const relatedProducts = useMemo(
    () =>
      ALL_PRODUCTS.filter((p) => p.id !== selectedProduct.id).slice(0, 3),
    [selectedProduct.id],
  )

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  )

  const cartDetails = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = ALL_PRODUCTS.find((p) => p.id === item.productId)
          return product ? { ...item, product } : null
        })
        .filter(Boolean),
    [cartItems],
  )

  const cartSubtotal = useMemo(
    () =>
      cartDetails.reduce(
        (sum, item) => sum + item.product.price * item.qty,
        0,
      ),
    [cartDetails],
  )

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0
    if (appliedCoupon === 'KALAHAMSA15') return Math.round(cartSubtotal * 0.15)
    if (appliedCoupon === 'SILK1000') return Math.min(1000, cartSubtotal)
    return 0
  }, [appliedCoupon, cartSubtotal])

  const finalTotal = Math.max(0, cartSubtotal - couponDiscount)
  const freeDeliveryThreshold = 20000
  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartSubtotal)
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((cartSubtotal / freeDeliveryThreshold) * 100),
  )

  const applyCouponCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase()
    if (code === 'KALAHAMSA15' || code === 'SILK1000') {
      setCouponInput(code)
      setAppliedCoupon(code)
      setCouponError('')
      setCouponListOpen(false)
    } else {
      setAppliedCoupon(null)
      setCouponError('Try KALAHAMSA15 or SILK1000')
    }
  }

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    applyCouponCode(couponInput)
  }

  const wishlistProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds],
  )

  const openCollectionPage = (filterId = 'all') => {
    setActiveCollection(filterId)
    setView('collection')
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProductPage = (productId) => {
    const target = ALL_PRODUCTS.find((p) => p.id === productId)
    setSelectedProductId(productId)
    setSelectedSize(target?.sizes[0] || 'Custom Fit')
    setSelectedSwatch(0)
    setPdpSlideIdx(0)
    setProductQty(1)
    setOpenPdpAccordion(null)
    setView('product')
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openAboutPage = () => {
    setView('about')
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openAccountPage = () => {
    setView('account')
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = (sectionId) => {
    setView('home')
    setOpenDropdown(null)
    setMobileMenuOpen(false)
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const addToCart = (productId, sizeOverride, qty = 1) => {
    const product = ALL_PRODUCTS.find((p) => p.id === productId)
    if (!product) return
    const size = sizeOverride || product.sizes[0]
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === productId && item.size === size,
      )
      if (existingIdx > -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...prev, { productId, size, qty }]
    })
    setWishlistOpen(false)
    setCartOpen(true)
  }

  const updateCartQty = (productId, size, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    )
  }

  const removeFromCart = (productId, size) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size),
      ),
    )
  }

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    )
  }

  const moveWishlistToCart = (productId) => {
    addToCart(productId)
    setWishlistIds((prev) => prev.filter((id) => id !== productId))
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    searchInputRef.current?.focus()
  }

  const prevTestimonial = () => {
    setTestimonialIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    )
  }

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const currentCollectionMeta = EXPLORE_COLLECTIONS.find(
    (c) => c.id === activeCollection,
  )

  return (
    <>
      <div className="site-header-sticky">
        {/* Top Auto-Scrolling News Ticker */}
        <div className="announcement-bar" aria-label="Offers and announcements">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="ticker-group" aria-hidden={dup === 1}>
                {ANNOUNCEMENTS.map((text, idx) => (
                  <span key={`${dup}-${idx}`} className="ticker-item">
                    <span>{text}</span>
                    <span className="ticker-separator" aria-hidden="true">
                      &bull;
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Main Navigation Header */}
        <header
          className="main-header"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <div className="header-inner">
            {/* Left: Menu Items */}
            <nav className="nav-links" aria-label="Primary Navigation">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="nav-item-wrapper"
                  onMouseEnter={() => {
                    if (item.hasMega) {
                      setOpenDropdown(item.label)
                      setLastMegaKey(item.label)
                      setMegaFeaturedIdx(0)
                    } else {
                      setOpenDropdown(null)
                    }
                  }}
                >
                  <a
                    href={item.href}
                    className={`nav-link${openDropdown === item.label ? ' active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      if (item.label === 'HOME') goHome()
                      else if (item.label === 'ABOUT') openAboutPage()
                      else if (item.label === 'CONTACT') goHome('contact')
                      else if (item.label === 'SHOP') openCollectionPage('all')
                      else if (item.label === 'COLLECTIONS')
                        openCollectionPage('all')
                    }}
                    aria-expanded={
                      item.hasMega ? openDropdown === item.label : undefined
                    }
                  >
                    <span>{item.label}</span>
                    {item.hasMega && (
                      <svg
                        className="nav-chevron"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </a>
                </div>
              ))}
            </nav>

            {/* Mobile Menu Toggle (Left on small screens) */}
            <button
              type="button"
              className="header-icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {/* Center: Brand Logo */}
            <a
              href="#home"
              className="brand-logo"
              aria-label="Kalahamsa Home"
              onClick={(e) => {
                e.preventDefault()
                goHome()
              }}
            >
              <img
                src={kalahamsaLogo}
                alt="Kalahamsa - Wings of fashion"
                className="brand-logo-img"
              />
            </a>

            {/* Right: 3D Pill Search Bar, Profile, Wishlist & Bag */}
            <div className="header-actions">
              <div className="pill-search">
                <input
                  ref={searchInputRef}
                  type="search"
                  className="pill-search-input"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    if (e.target.value.trim() && view !== 'collection') {
                      setActiveCollection('all')
                      setView('collection')
                    }
                  }}
                  placeholder={typedPlaceholder || 'Search...'}
                  aria-label="Search collection"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="pill-search-clear"
                    onClick={handleClearSearch}
                    aria-label="Clear search"
                    title="Clear search"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                )}
                <span className="pill-search-divider" aria-hidden="true" />
                <button
                  type="button"
                  className="pill-search-submit"
                  onClick={() => openCollectionPage('all')}
                  aria-label="Search"
                  title="Search"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="m15.5 15.5 4.5 4.5" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                className="header-icon-btn"
                onClick={openAccountPage}
                aria-label="My Account"
                title="My Account"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
                </svg>
              </button>

              <button
                type="button"
                className="header-icon-btn"
                onClick={() => {
                  setCartOpen(false)
                  setWishlistOpen(true)
                }}
                aria-label={`Wishlist with ${wishlistIds.length} items`}
                title="Wishlist"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20.25s-8-4.95-8-10.35A4.65 4.65 0 0 1 12 6.6a4.65 4.65 0 0 1 8 3.3c0 5.4-8 10.35-8 10.35Z" />
                </svg>
                {wishlistIds.length > 0 && (
                  <span className="header-icon-badge">
                    {wishlistIds.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                className="header-icon-btn"
                onClick={() => {
                  setWishlistOpen(false)
                  setCartOpen(true)
                }}
                aria-label={`Shopping Bag with ${cartCount} items`}
                title="Shopping Bag"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5.5 8h13l1 12H4.5l1-12Z" />
                  <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
                </svg>
                {cartCount > 0 && (
                  <span className="header-icon-badge">{cartCount}</span>
                )}
              </button>
            </div>
          </div>

          {/* Full-Width Mega Menu Dropdown */}
          {(() => {
            const currentKey = openDropdown || lastMegaKey
            const isMegaOpen = Boolean(openDropdown && MEGA_MENUS[openDropdown])
            const activeMega = MEGA_MENUS[currentKey]
            const isCollectionsMega = currentKey === 'COLLECTIONS'
            const activeHoveredCol =
              EXPLORE_COLLECTIONS.find((c) => c.id === hoveredCollectionId) ||
              EXPLORE_COLLECTIONS[0]
            const featuredSlide =
              activeMega.featured[megaFeaturedIdx % activeMega.featured.length]
            return (
              <div
                className={`mega-menu${isMegaOpen ? ' open' : ''}`}
                aria-hidden={!isMegaOpen}
              >
                <div className="mega-menu-inner">
                  {isCollectionsMega ? (
                    <div className="mega-collections-split">
                      <div className="mega-col">
                        <span className="mega-col-heading">COLLECTIONS</span>
                        <ul className="mega-col-list mega-parent-list">
                          {EXPLORE_COLLECTIONS.map((col) => {
                            const isActive = col.id === activeHoveredCol.id
                            return (
                              <li key={col.id}>
                                <button
                                  type="button"
                                  className={`mega-col-link mega-col-btn mega-parent-btn${isActive ? ' active' : ''}`}
                                  onMouseEnter={() =>
                                    setHoveredCollectionId(col.id)
                                  }
                                  onClick={() => openCollectionPage(col.id)}
                                >
                                  <span>{col.name}</span>
                                  {col.subcategories && (
                                    <span
                                      className="mega-parent-arrow"
                                      aria-hidden="true"
                                    >
                                      &rarr;
                                    </span>
                                  )}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>

                      <div className="mega-sub-panel">
                        <div className="mega-sub-header">
                          <span className="mega-col-heading">
                            {activeHoveredCol.subcategories
                              ? activeHoveredCol.name
                              : 'CURATED EDIT'}
                          </span>
                          <p className="mega-sub-desc">
                            {activeHoveredCol.description}
                          </p>
                        </div>

                        {activeHoveredCol.subcategories ? (
                          <ul className="mega-sub-list">
                            {activeHoveredCol.subcategories.map((sub) => (
                              <li key={sub}>
                                <button
                                  type="button"
                                  className="mega-sub-link"
                                  onClick={() =>
                                    openCollectionPage(activeHoveredCol.id)
                                  }
                                >
                                  {sub}
                                </button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <button
                            type="button"
                            className="mega-sub-discover"
                            onClick={() =>
                              openCollectionPage(activeHoveredCol.id)
                            }
                          >
                            View {activeHoveredCol.name} &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="mega-menu-columns">
                      {activeMega.columns.map((col) => (
                        <div key={col.heading} className="mega-col">
                          <span className="mega-col-heading">
                            {col.heading}
                          </span>
                          <ul className="mega-col-list">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <button
                                  type="button"
                                  className="mega-col-link mega-col-btn"
                                  onClick={() =>
                                    openCollectionPage(link.filter)
                                  }
                                >
                                  <span>{link.label}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {featuredSlide && (
                    <div className="mega-featured-card">
                      <img
                        src={
                          isCollectionsMega
                            ? activeHoveredCol.image
                            : featuredSlide.image
                        }
                        alt={
                          isCollectionsMega
                            ? activeHoveredCol.name
                            : featuredSlide.title
                        }
                        className="mega-featured-img"
                      />
                      <div className="mega-featured-overlay">
                        <div className="mega-featured-top">
                          <span className="mega-featured-tag">
                            {isCollectionsMega
                              ? 'COLLECTION'
                              : featuredSlide.tag}
                          </span>
                          {!isCollectionsMega && (
                            <div className="mega-featured-arrows">
                              <button
                                type="button"
                                aria-label="Previous featured"
                                onClick={() =>
                                  setMegaFeaturedIdx((idx) =>
                                    (idx - 1 + activeMega.featured.length) %
                                    activeMega.featured.length,
                                  )
                                }
                              >
                                &lsaquo;
                              </button>
                              <button
                                type="button"
                                aria-label="Next featured"
                                onClick={() =>
                                  setMegaFeaturedIdx((idx) =>
                                    (idx + 1) % activeMega.featured.length,
                                  )
                                }
                              >
                                &rsaquo;
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="mega-featured-bottom">
                          <button
                            type="button"
                            className="mega-featured-title mega-featured-title-btn"
                            onClick={() =>
                              openCollectionPage(
                                isCollectionsMega
                                  ? activeHoveredCol.id
                                  : featuredSlide.filter,
                              )
                            }
                          >
                            {isCollectionsMega
                              ? activeHoveredCol.name
                              : featuredSlide.title}
                          </button>
                          {!isCollectionsMega && (
                            <div className="mega-featured-progress">
                              <span>0{megaFeaturedIdx + 1}</span>
                              <span className="mega-progress-bar">
                                <span
                                  className="mega-progress-fill"
                                  style={{
                                    width: `${((megaFeaturedIdx + 1) / activeMega.featured.length) * 100}%`,
                                  }}
                                />
                              </span>
                              <span>0{activeMega.featured.length}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })()}

          {/* Mobile Drawer */}
          <div className={`mobile-nav-drawer${mobileMenuOpen ? ' open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  if (item.label === 'HOME') goHome()
                  else if (item.label === 'ABOUT') openAboutPage()
                  else if (item.label === 'CONTACT') goHome('contact')
                  else openCollectionPage('all')
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </header>
      </div>

      {/* VIEW 1: HOME PAGE */}
      {view === 'home' && (
        <>
          {/* Home Auto-Carousel Banner: Slide 1 = Offer Banner, Slide 2 = Split Video Banner */}
          <main id="home" className="home-banner">
            <div
              className="home-banner-track"
              style={{ transform: `translateX(-${heroSlide * 50}%)` }}
            >
              {/* Slide 1: Offer Banner */}
              <div className="home-banner-slide">
                <section
                  className="offer-banner-section home-offer-slide"
                  aria-label="Seasonal Offer"
                >
                  <div className="offer-media-panel">
                    <img
                      src={kundanapuBommaImg}
                      alt="Kalahamsa bridal couture"
                      className="offer-media-img"
                    />
                  </div>

                  <div className="offer-center-panel">
                    <span className="offer-date">
                      Limited Time Festive Edit
                    </span>
                    <h1 className="offer-headline">GRAB 60% OFF</h1>
                    <p className="offer-subtext">
                      Shop your favorites before they&rsquo;re gone
                    </p>
                    <div className="offer-cta-group">
                      <button
                        type="button"
                        className="offer-shop-now-btn roll-btn"
                        onClick={() => openCollectionPage('all')}
                        aria-label="Shop Now"
                      >
                        <RollText text="SHOP NOW" />
                      </button>
                    </div>
                  </div>

                  <div className="offer-media-panel">
                    <img
                      src={modernWomenImg}
                      alt="Kalahamsa contemporary couture"
                      className="offer-media-img"
                    />
                  </div>
                </section>
              </div>

              {/* Slide 2: Split Video Banner */}
              <div className="home-banner-slide">
                <div className="banner-video-grid">
                  <div className="banner-video-panel">
                    <video
                      className="banner-video"
                      src={video1}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </div>

                  <div className="banner-video-panel">
                    <video
                      className="banner-video"
                      src={video2}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="home-banner-dots"
              role="tablist"
              aria-label="Home banner slides"
            >
              <button
                type="button"
                role="tab"
                aria-selected={heroSlide === 0}
                aria-label="Show Offer Banner"
                className={`home-banner-dot${heroSlide === 0 ? ' active' : ''}`}
                onClick={() => setHeroSlide(0)}
              />
              <button
                type="button"
                role="tab"
                aria-selected={heroSlide === 1}
                aria-label="Show Video Banner"
                className={`home-banner-dot${heroSlide === 1 ? ' active' : ''}`}
                onClick={() => setHeroSlide(1)}
              />
            </div>
          </main>

          {/* Explore Collections */}
          <section id="collections" className="collections-section">
            <div className="collections-header">
              <div>
                <span className="collections-eyebrow">Curated Edits</span>
                <h2 className="collections-title">Explore Collections</h2>
              </div>
              <p className="section-header-desc">
                All eight signature collections with their respective runway
                and craft videos below each category.
              </p>
            </div>

            <div className="collections-all-grid">
              {EXPLORE_COLLECTIONS.map((item) => (
                <div key={item.id} className="collection-column-item">
                  <button
                    type="button"
                    className="collection-circle-card collection-circle-btn"
                    onClick={() => openCollectionPage(item.id)}
                  >
                    <div className="collection-circle">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="collection-circle-img"
                      />
                    </div>
                    <span className="collection-circle-name">{item.name}</span>
                  </button>

                  <button
                    type="button"
                    className="collection-video-card"
                    onClick={() => openCollectionPage(item.id)}
                    aria-label={`Watch ${item.name} video`}
                  >
                    <video
                      src={item.video}
                      poster={item.image}
                      className="collection-video-el"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <span className="collection-video-badge">VIDEO</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Shop Best Sellers */}
          <ProductGridSection
            id="best-sellers"
            eyebrow="Most Loved"
            title="Shop Best Sellers"
            description="Most-loved Kanchipuram weaves and bridal silhouettes chosen by our patrons across India."
            products={bestSellers}
            columns={4}
            onAddToCart={(id) => addToCart(id)}
            onViewProduct={openProductPage}
            onViewAll={() => openCollectionPage('best-sellers')}
          />

          {/* Shop New Arrivals */}
          <ProductGridSection
            id="new-arrivals"
            eyebrow="Fresh From The Loom"
            title="Shop New Arrivals"
            description="Freshly loomed pieces and seasonal couture drops, ready for custom fitting."
            products={newArrivals}
            columns={4}
            onAddToCart={(id) => addToCart(id)}
            onViewProduct={openProductPage}
            onViewAll={() => openCollectionPage('new-arrivals')}
          />

          {/* Split Story Section */}
          <section id="about" className="story-split-section">
            <div className="story-split-content">
              <span className="story-eyebrow">WE ARE A</span>
              <h2 className="story-title">Women-Led Design Studio</h2>
              <p className="story-subtitle">
                Rooted in South Indian textile heritage, Kalahamsa brings
                together master handloom weavers and modern patternmakers to
                craft heirloom Kanchipuram silks, bridal lehengas, and bespoke
                silhouettes tailored to your exact measurements.
              </p>
              <p className="story-subtitle">
                Every piece is woven in small batches using pure mulberry silk,
                antique gold zari, and hand-finished embroidery—designed to be
                worn, cherished, and passed down through generations.
              </p>
              <div className="story-highlights">
                <div className="story-highlight-item">
                  <span className="story-highlight-value">100%</span>
                  <span className="story-highlight-label">Pure Handloom</span>
                </div>
                <div className="story-highlight-item">
                  <span className="story-highlight-value">Bespoke</span>
                  <span className="story-highlight-label">Custom Fitting</span>
                </div>
                <div className="story-highlight-item">
                  <span className="story-highlight-value">All Over India</span>
                  <span className="story-highlight-label">Free Shipping</span>
                </div>
                <div className="story-highlight-item">
                  <span className="story-highlight-value">
                    Pan-India Service
                  </span>
                  <span className="story-highlight-label">
                    Available (Delivery Charges Applicable)
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="story-btn roll-btn"
                onClick={openAboutPage}
                aria-label="Read Our Story"
              >
                <RollText text="Read Our Story" />
              </button>
            </div>
            <div className="story-split-media">
              <img
                src={saareegamaImg}
                alt="Kalahamsa handcrafted silk saree"
                className="story-split-img"
              />
            </div>
          </section>

          {/* Designer Wear Section */}
          <section id="designer-wear" className="designer-wear-section">
            <div className="section-header-left">
              <div>
                <span className="collections-eyebrow">Couture Edit</span>
                <h2 className="collections-title">Designer Wear</h2>
              </div>
              <p className="section-header-desc">
                Handcrafted bridal couture, red-carpet drapes, and small-batch
                heirloom weaves tailored in our Hyderabad atelier.
              </p>
            </div>

            <div className="designer-wear-grid">
              {[
                {
                  id: 'pride',
                  tag: 'Signature Couture',
                  title: 'Kalahamsa Pride',
                  desc: 'Sculpted draped gowns and statement silhouettes crafted for milestone evenings.',
                  image: modernWomenImg,
                },
                {
                  id: 'ethnics',
                  tag: 'Bridal & Festive',
                  title: 'Kalahamsa Ethnics',
                  desc: 'Zardozi bridal lehengas and festive ensembles embellished by master karigars.',
                  image: kundanapuBommaImg,
                },
                {
                  id: 'handlooms',
                  tag: 'Heirloom Silks',
                  title: 'Kalahamsa Handlooms',
                  desc: 'Pure mulberry Kanchipuram silks woven with antique gold korvai zari borders.',
                  image: saareegamaImg,
                },
              ].map((card) => (
                <article key={card.id} className="designer-wear-card">
                  <div className="designer-wear-media">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="designer-wear-img"
                    />
                  </div>
                  <div className="designer-wear-body">
                    <span className="designer-wear-tag">{card.tag}</span>
                    <h3 className="designer-wear-title">{card.title}</h3>
                    <p className="designer-wear-desc">{card.desc}</p>
                    <button
                      type="button"
                      className="designer-wear-btn roll-btn"
                      onClick={() => openCollectionPage(card.id)}
                    >
                      <RollText text="Explore Edit" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Celebs Space Section */}
          <section id="celebs-space" className="space-showcase-section">
            <div className="section-header-left">
              <div>
                <span className="collections-eyebrow">Spotlight</span>
                <h2 className="collections-title">Celebs Space</h2>
              </div>
              <p className="section-header-desc">
                Stars and couture patrons spotted in Kalahamsa silhouettes
                across red carpets and celebrations.
              </p>
            </div>

            <div className="space-showcase-inner">
              <div className="about-celeb-grid">
                {ABOUT_STUDIO.celebrityShowcase.map((celeb) => (
                  <article key={celeb.id} className="about-celeb-card">
                    <div className="about-celeb-media">
                      <video
                        src={celeb.video}
                        poster={celeb.image}
                        className="space-video-always"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <span className="about-celeb-badge">REEL</span>
                    </div>
                    <div className="about-celeb-meta">
                      <h3 className="about-celeb-name">{celeb.name}</h3>
                      <p className="about-celeb-occasion">{celeb.occasion}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Manufacture Space Section */}
          <section
            id="manufacture-space"
            className="space-showcase-section space-showcase-ivory"
          >
            <div className="section-header-left">
              <div>
                <span className="collections-eyebrow">Behind The Loom</span>
                <h2 className="collections-title">Manufacture Space</h2>
              </div>
              <p className="section-header-desc">
                Inside our weaving looms, zardozi embroidery frames, and
                bespoke tailoring floor.
              </p>
            </div>

            <div className="space-showcase-inner">
              <div className="atelier-mfg-grid">
                {ABOUT_STUDIO.manufactureSpace.map((item) => (
                  <article key={item.id} className="about-celeb-card">
                    <div className="about-celeb-media atelier-mfg-media">
                      <video
                        src={item.video}
                        poster={item.image}
                        className="space-video-always"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <span className="about-celeb-badge">ATELIER</span>
                    </div>
                    <div className="about-celeb-meta">
                      <h3 className="about-celeb-name">{item.title}</h3>
                      <p className="about-celeb-occasion">{item.caption}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="testimonials-section">
            <div className="section-header-left">
              <div>
                <span className="collections-eyebrow">Client Love</span>
                <h2 className="collections-title">Testimonials</h2>
              </div>
              <p className="section-header-desc">
                Real stories from brides and couture patrons who wear Kalahamsa.
              </p>
            </div>

            <div className="testimonials-container">
              <div className="testimonials-carousel">
                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={prevTestimonial}
                  aria-label="Previous testimonial"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <div
                  className="testimonial-slide"
                  key={TESTIMONIALS[testimonialIndex].id}
                >
                  <div className="testimonial-avatar-wrap">
                    <span className="testimonial-blob-back" aria-hidden="true" />
                    <span className="testimonial-blob-mid" aria-hidden="true" />
                    <img
                      src={TESTIMONIALS[testimonialIndex].image}
                      alt={TESTIMONIALS[testimonialIndex].name}
                      className="testimonial-avatar"
                    />
                  </div>

                  <div className="testimonial-body">
                    <p className="testimonial-quote">
                      {TESTIMONIALS[testimonialIndex].quote}
                    </p>
                    <div className="testimonial-author">
                      <span className="testimonial-name">
                        {TESTIMONIALS[testimonialIndex].name}
                      </span>
                      <span className="testimonial-role">
                        {TESTIMONIALS[testimonialIndex].role}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="testimonial-nav-btn"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>

              <div
                className="testimonial-dots"
                role="tablist"
                aria-label="Testimonial slides"
              >
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={testimonialIndex === idx}
                    aria-label={`View testimonial from ${item.name}`}
                    className={`testimonial-dot${testimonialIndex === idx ? ' active' : ''}`}
                    onClick={() => setTestimonialIndex(idx)}
                  />
                ))}
              </div>

              <div className="free-delivery-bar" aria-label="Delivery Benefits">
                <div className="free-delivery-item">
                  <span className="free-delivery-mark" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 17h4V5H2v12h3" />
                      <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" />
                      <circle cx="7.5" cy="17.5" r="2.5" />
                      <circle cx="17.5" cy="17.5" r="2.5" />
                    </svg>
                  </span>
                  <div className="free-delivery-text">
                    <strong>Free Delivery Across India</strong>
                    <span>Complimentary shipping, no minimum spend</span>
                  </div>
                </div>

                <div className="free-delivery-item">
                  <span className="free-delivery-mark" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <div className="free-delivery-text">
                    <strong>100% Insured Dispatch</strong>
                    <span>Tamper-proof muslin &amp; tracked courier</span>
                  </div>
                </div>

                <div className="free-delivery-item">
                  <span className="free-delivery-mark" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="free-delivery-text">
                    <strong>Pan-India Coverage</strong>
                    <span>Express delivery to 19,000+ pin codes</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Festive Offer Banner */}
          <section
            className="offer-banner-section offer-banner-mid"
            aria-label="Seasonal Offer"
          >
            <div className="offer-media-panel">
              <img
                src={kundanapuBommaImg}
                alt="Kalahamsa bridal couture"
                className="offer-media-img"
              />
            </div>

            <div className="offer-center-panel">
              <span className="offer-date">Limited Time Festive Edit</span>
              <h2 className="offer-headline">GRAB 60% OFF</h2>
              <p className="offer-subtext">
                Shop your favorites before they&rsquo;re gone
              </p>
              <div className="offer-cta-group">
                <button
                  type="button"
                  className="offer-shop-now-btn roll-btn"
                  onClick={() => openCollectionPage('all')}
                  aria-label="Shop Now"
                >
                  <RollText text="SHOP NOW" />
                </button>
              </div>
            </div>

            <div className="offer-media-panel">
              <img
                src={modernWomenImg}
                alt="Kalahamsa contemporary couture"
                className="offer-media-img"
              />
            </div>
          </section>
        </>
      )}

      {/* VIEW 4: MY ACCOUNT PAGE (with Know Before You Go FAQs) */}
      {view === 'account' && (
        <main className="account-page">
          <div className="account-container">
            <div className="page-breadcrumb">
              <button
                type="button"
                className="breadcrumb-link"
                onClick={() => goHome()}
              >
                Home
              </button>
              <span>/</span>
              <span>My Account</span>
            </div>

            <div className="account-hero-card">
              <div>
                <span className="collections-eyebrow">Kalahamsa Patron</span>
                <h1 className="account-title">My Account</h1>
                <p className="account-subtitle">
                  Manage your orders, saved weaves, custom fitting notes, and
                  support questions.
                </p>
              </div>
              <div className="account-quick-actions">
                <button
                  type="button"
                  className="btn-view-all roll-btn"
                  onClick={() => setWishlistOpen(true)}
                >
                  <RollText text={`Wishlist (${wishlistIds.length})`} />
                </button>
                <button
                  type="button"
                  className="btn-add-cart roll-btn"
                  onClick={() => setCartOpen(true)}
                >
                  <RollText text={`Your Bag (${cartCount})`} />
                </button>
              </div>
            </div>

            {/* Know Before You Go - FAQs */}
            <section id="faqs" className="faq-section account-faq-section">
              <div className="faq-container">
                <div className="faq-header-row">
                  <div>
                    <h2 className="faq-main-title">KNOW BEFORE YOU GO</h2>
                    <p className="faq-subtitle">
                      Find answers to common questions about orders, shipping,
                      and custom fitting.
                    </p>
                  </div>
                </div>

                <div className="faq-list">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaqIndex === idx
                    return (
                      <div
                        key={item.q}
                        className={`faq-item${isOpen ? ' open' : ''}`}
                      >
                        <button
                          type="button"
                          className="faq-question-btn"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.q}</span>
                          <span className="faq-plus-icon" aria-hidden="true" />
                        </button>
                        <div className="faq-answer-collapse">
                          <div className="faq-answer-inner">
                            <p className="faq-answer">{item.a}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          </div>
        </main>
      )}

      {/* VIEW 2: COLLECTION PAGE */}
      {view === 'collection' && (
        <main className="collection-page">
          {/* Full-Width Collection Banner */}
          <section className="collection-hero-banner">
            <img
              src={currentCollectionMeta?.image || saareegamaImg}
              alt={currentCollectionMeta?.name || 'Kalahamsa Collections'}
              className="collection-hero-img"
            />
            <div className="collection-hero-overlay">
              <div className="collection-hero-inner">
                <div className="page-breadcrumb page-breadcrumb-light">
                  <button
                    type="button"
                    className="breadcrumb-link breadcrumb-link-light"
                    onClick={() => goHome()}
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span>Collections</span>
                  {currentCollectionMeta && (
                    <>
                      <span>/</span>
                      <span>{currentCollectionMeta.name}</span>
                    </>
                  )}
                </div>

                <span className="collection-hero-eyebrow">
                  Kalahamsa Atelier
                </span>
                <h1 className="collection-hero-title">
                  {currentCollectionMeta
                    ? currentCollectionMeta.name
                    : activeCollection === 'best-sellers'
                      ? 'Best Sellers'
                      : activeCollection === 'new-arrivals'
                        ? 'New Arrivals'
                        : 'All Collections'}
                </h1>
                <p className="collection-hero-desc">
                  {currentCollectionMeta
                    ? currentCollectionMeta.description
                    : 'Handwoven sarees, bridal lehengas, and custom-tailored couture crafted in small runs.'}
                </p>
                <span className="collection-hero-count">
                  {collectionProducts.length}{' '}
                  {collectionProducts.length === 1 ? 'Piece' : 'Pieces'}
                </span>
              </div>
            </div>
          </section>

          <div className="collection-page-container collection-page-grid-wrap">
            <div className="collection-toolbar">
              <span className="collection-toolbar-count">
                Showing {collectionProducts.length}{' '}
                {collectionProducts.length === 1 ? 'Piece' : 'Pieces'}
              </span>
              <label className="collection-sort-wrap">
                <span>Sort by</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="collection-sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </label>
            </div>

            {collectionProducts.length > 0 ? (
              <div className="products-grid">
                {collectionProducts.map((product) => (
                  <article key={product.id} className="product-card">
                    <div className="product-media">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-media-img"
                        onClick={() => openProductPage(product.id)}
                      />
                      {product.video && (
                        <video
                          className="product-media-video"
                          src={product.video}
                          autoPlay
                          loop
                          muted
                          playsInline
                          onClick={() => openProductPage(product.id)}
                        />
                      )}
                      <button
                        type="button"
                        className="product-view-btn roll-btn"
                        onClick={() => openProductPage(product.id)}
                        aria-label={`View details for ${product.name}`}
                      >
                        <RollText text="VIEW DETAILS" />
                      </button>
                    </div>

                    <div className="product-info">
                      <span className="product-kicker-small">
                        {product.collection}
                      </span>
                      <div className="product-title-row">
                        <h3
                          className="product-name product-name-clickable"
                          onClick={() => openProductPage(product.id)}
                        >
                          {product.name}
                        </h3>

                        <div
                          className="product-rating-inline-row"
                          aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5Z" />
                          </svg>
                          <span className="product-rating-score">
                            {product.rating.toFixed(1)}
                          </span>
                          <span className="product-rating-count">
                            ({product.reviewCount})
                          </span>
                        </div>
                      </div>

                      <div className="product-prices">
                        <span className="product-price">
                          {formatINR(product.price)}
                        </span>
                        <span className="product-price-old">
                          {formatINR(product.originalPrice)}
                        </span>
                        <span className="product-save-text">
                          Save{' '}
                          {formatINR(product.originalPrice - product.price)}
                        </span>
                        <span className="product-discount-pill">
                          {getDiscountPercent(
                            product.originalPrice,
                            product.price,
                          )}
                          % OFF
                        </span>
                      </div>

                      <button
                        type="button"
                        className="btn-add-cart-outline roll-btn"
                        onClick={() => addToCart(product.id)}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <RollText text="Add to Cart" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="drawer-empty">
                <p>No pieces matched &ldquo;{searchQuery}&rdquo;.</p>
                <button
                  type="button"
                  className="btn-view-all roll-btn"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveCollection('all')
                  }}
                >
                  <RollText text="Reset Filters" />
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {/* VIEW 3: PRODUCT DETAILS PAGE */}
      {view === 'product' && (
        <main className="pdp-page">
          <section className="pdp-split-layout">
            {/* Left 50%: Editorial Image Canvas */}
            <div className="pdp-left-canvas">
              <div className="pdp-image-stage">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="pdp-stage-img"
                />
              </div>

              <div className="pdp-carousel-dots" aria-label="Image slides">
                {[0, 1, 2, 3].map((dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    className={`pdp-carousel-dot${pdpSlideIdx === dotIdx ? ' active' : ''}`}
                    onClick={() => setPdpSlideIdx(dotIdx)}
                    aria-label={`View slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right 50%: Clean White Product Info */}
            <div className="pdp-right-panel">
              <h1 className="pdp-clean-title">{selectedProduct.name}</h1>
              <p className="pdp-byline">
                Designed with &#9825; by Kalahamsa &bull;{' '}
                {selectedProduct.collection}
              </p>

              <div className="pdp-clean-prices">
                <span className="pdp-clean-price">
                  {formatINR(selectedProduct.price)}
                </span>
                <span className="pdp-clean-old">
                  {formatINR(selectedProduct.originalPrice)}
                </span>
              </div>

              <div className="pdp-swatch-row" aria-label="Color variants">
                {['#C20E67', '#850844', '#762344', '#B97D7B'].map(
                  (hex, idx) => (
                    <button
                      key={hex}
                      type="button"
                      className={`pdp-color-dot${selectedSwatch === idx ? ' active' : ''}`}
                      onClick={() => setSelectedSwatch(idx)}
                      aria-label={`Select shade ${idx + 1}`}
                    >
                      <span style={{ backgroundColor: hex }} />
                    </button>
                  ),
                )}
              </div>

              <div className="pdp-size-row">
                {selectedProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`pdp-size-chip${selectedSize === sz ? ' active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>

              <span className="pdp-status-pill">
                <span className="pdp-status-dot" aria-hidden="true" />
                Available
              </span>

              <p className="pdp-clean-desc">{selectedProduct.description}</p>

              <a href="#pdp-more" className="pdp-discover-link">
                Discover more &darr;
              </a>

              <div className="pdp-divider" />

              <div className="pdp-features-row">
                <span className="pdp-features-label">Features</span>
                <span className="pdp-feature-tag">Pure Handloom</span>
                <span className="pdp-feature-tag">Custom Fit</span>
                <span className="pdp-feature-tag">
                  All Over India Free Shipping
                </span>
              </div>

              <div className="pdp-guide-links">
                <button
                  type="button"
                  className="pdp-guide-btn"
                  onClick={() =>
                    setOpenPdpAccordion(openPdpAccordion === 0 ? null : 0)
                  }
                >
                  + Size Guide
                </button>
                <button
                  type="button"
                  className="pdp-guide-btn"
                  onClick={() =>
                    setOpenPdpAccordion(openPdpAccordion === 1 ? null : 1)
                  }
                >
                  + Care Guide
                </button>
              </div>

              {openPdpAccordion !== null && (
                <p className="pdp-guide-panel">
                  {openPdpAccordion === 0
                    ? 'Standard Indian sizing (XS–XL) plus bespoke Custom Fit. Select Custom Fit and our stylist will confirm your exact measurements.'
                    : `${selectedProduct.fabric}. Dry clean only and store wrapped in breathable muslin away from direct sunlight.`}
                </p>
              )}

              <div className="pdp-divider" />

              <div className="pdp-buy-row">
                <div className="pdp-minimal-qty" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setProductQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{productQty}</span>
                  <button
                    type="button"
                    onClick={() => setProductQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="pdp-primary-pill roll-btn"
                  onClick={() =>
                    addToCart(selectedProduct.id, selectedSize, productQty)
                  }
                >
                  <RollText text="Add to Cart" />
                </button>

                <button
                  type="button"
                  className={`pdp-wishlist-btn${wishlistIds.includes(selectedProduct.id) ? ' active' : ''}`}
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  aria-label="Save to Wishlist"
                  title="Save to Wishlist"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill={
                      wishlistIds.includes(selectedProduct.id)
                        ? 'currentColor'
                        : 'none'
                    }
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20.25s-8-4.95-8-10.35A4.65 4.65 0 0 1 12 6.6a4.65 4.65 0 0 1 8 3.3c0 5.4-8 10.35-8 10.35Z" />
                  </svg>
                </button>
              </div>
            </div>
          </section>

          <div id="pdp-more" className="pdp-related-wrap">
            <div className="section-header-left">
              <div>
                <span className="collections-eyebrow">Complete The Look</span>
                <h2 className="collections-title">You May Also Like</h2>
              </div>
            </div>
            <div className="products-grid">
              {relatedProducts.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-media">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-media-img"
                      onClick={() => openProductPage(product.id)}
                    />
                    <button
                      type="button"
                      className="product-view-btn roll-btn"
                      onClick={() => openProductPage(product.id)}
                    >
                      <RollText text="VIEW DETAILS" />
                    </button>
                  </div>
                  <div className="product-info">
                    <span className="product-card-kicker">
                      {product.collection}
                    </span>
                    <div className="product-info-row">
                      <h3
                        className="product-name product-name-clickable"
                        onClick={() => openProductPage(product.id)}
                      >
                        {product.name}
                      </h3>
                      <div className="product-prices">
                        <span className="product-discount-tag">
                          {getDiscountPercent(
                            product.originalPrice,
                            product.price,
                          )}
                          % OFF
                        </span>
                        <span className="product-price-old">
                          {formatINR(product.originalPrice)}
                        </span>
                        <span className="product-price">
                          {formatINR(product.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* VIEW 5: ABOUT US PAGE */}
      {view === 'about' && (
        <main className="about-page">
          <div className="about-container">
            <div className="page-breadcrumb">
              <button
                type="button"
                className="breadcrumb-link"
                onClick={() => goHome()}
              >
                Home
              </button>
              <span>/</span>
              <span>About Us</span>
            </div>

            {/* 6) Kalahamsa Studio Details & Description */}
            <section className="about-studio-grid">
              <div className="about-studio-copy">
                <span className="collections-eyebrow">
                  {ABOUT_STUDIO.eyebrow}
                </span>
                <h1 className="about-studio-title">{ABOUT_STUDIO.title}</h1>
                <p className="about-studio-desc">{ABOUT_STUDIO.description}</p>
              </div>

              <div className="about-studio-media">
                <img
                  src={saareegamaImg}
                  alt="Kalahamsa Studio Handloom Showcase"
                  className="about-studio-img"
                />
              </div>
            </section>

            {/* 8) Celebrities Pics & Videos Provision */}
            <section className="about-section-block">
              <div className="section-header-left">
                <div>
                  <span className="collections-eyebrow">Spotlight</span>
                  <h2 className="collections-title">
                    Celebrities in Kalahamsa
                  </h2>
                </div>
                <p className="section-header-desc">
                  Hover any celebrity look to preview the editorial motion reel.
                </p>
              </div>

              <div className="about-celeb-grid">
                {ABOUT_STUDIO.celebrityShowcase.map((celeb) => (
                  <article key={celeb.id} className="about-celeb-card">
                    <div className="about-celeb-media">
                      <img
                        src={celeb.image}
                        alt={celeb.name}
                        className="about-celeb-img"
                      />
                      <video
                        src={celeb.video}
                        className="about-celeb-video"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                      <span className="about-celeb-badge">REEL</span>
                    </div>
                    <div className="about-celeb-meta">
                      <h3 className="about-celeb-name">{celeb.name}</h3>
                      <p className="about-celeb-occasion">{celeb.occasion}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 9) Customer Feedback */}
            <section className="about-section-block">
              <div className="section-header-left">
                <div>
                  <span className="collections-eyebrow">Verified Patrons</span>
                  <h2 className="collections-title">Customer Feedback</h2>
                </div>
                <p className="section-header-desc">
                  Words from brides and couture clients who wear Kalahamsa
                  around the world.
                </p>
              </div>

              <div className="about-feedback-grid">
                {TESTIMONIALS.map((item) => (
                  <article key={item.id} className="about-feedback-card">
                    <div className="product-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5Z" />
                        </svg>
                      ))}
                    </div>
                    <p className="about-feedback-quote">{item.quote}</p>
                    <div className="about-feedback-author">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="about-feedback-avatar"
                      />
                      <div>
                        <strong className="about-feedback-name">
                          {item.name}
                        </strong>
                        <span className="about-feedback-role">{item.role}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </main>
      )}

      {/* Editorial Footer */}
      <footer id="contact" className="site-footer">
        <div className="footer-inner">
          <div className="footer-top-grid">
            <div className="footer-brand-col">
              <a
                href="#home"
                className="footer-logo"
                aria-label="Kalahamsa Home"
                onClick={(e) => {
                  e.preventDefault()
                  goHome()
                }}
              >
                <img
                  src={kalahamsaLogo}
                  alt="Kalahamsa - Wings of fashion"
                  className="footer-logo-img"
                />
              </a>
              <p className="footer-brand-desc">
                Heirloom Indian weaves and custom-fitted couture, crafted in
                small runs with master artisans across India.
              </p>
              <div className="footer-socials" aria-label="Social Media">
                <a
                  href="#instagram"
                  className="footer-social-btn"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>
                <a
                  href="#facebook"
                  className="footer-social-btn"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" />
                  </svg>
                </a>
                <a
                  href="#pinterest"
                  className="footer-social-btn"
                  aria-label="Pinterest"
                  title="Pinterest"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M10 15.5c.8.6 1.8.8 2.8.5 2-.5 3.2-2.4 3.2-4.5 0-2.5-2-4.2-4.5-4.2-2.8 0-4.5 1.9-4.5 4.2 0 1 .4 1.9 1.1 2.4" />
                    <path d="m10.8 12.2-1.6 6.8" />
                  </svg>
                </a>
                <a
                  href="#youtube"
                  className="footer-social-btn"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                    <path
                      d="m10 9.5 5 2.5-5 2.5v-5Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">SHOP</span>
              {EXPLORE_COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  className="footer-col-btn"
                  onClick={() => openCollectionPage(col.id)}
                >
                  {col.name}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <span className="footer-col-title">HELP</span>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAccountPage}
              >
                Shipping &amp; Delivery
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAccountPage}
              >
                Custom Fitting Guide
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAccountPage}
              >
                Returns &amp; Exchanges
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAccountPage}
              >
                Garment Care
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAccountPage}
              >
                FAQs &amp; My Account
              </button>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">KALAHAMSA</span>
              <button
                type="button"
                className="footer-col-btn"
                onClick={() => goHome()}
              >
                Home
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={openAboutPage}
              >
                About
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={() => openCollectionPage('all')}
              >
                Shop
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={() => openCollectionPage('all')}
              >
                Collections
              </button>
              <button
                type="button"
                className="footer-col-btn"
                onClick={() => goHome('contact')}
              >
                Contact
              </button>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>&copy; {CURRENT_YEAR} Kalahamsa. All rights reserved.</span>

            {/* Payment Method Badges */}
            <div
              className="footer-payments"
              aria-label="Accepted payment methods"
            >
              <span className="payment-badge" title="Visa">
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <text
                    x="19"
                    y="15.5"
                    textAnchor="middle"
                    fill="#1A1F71"
                    fontSize="9.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    fontStyle="italic"
                  >
                    VISA
                  </text>
                </svg>
              </span>
              <span className="payment-badge" title="Mastercard">
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <circle cx="15" cy="12" r="6" fill="#EB001B" />
                  <circle
                    cx="23"
                    cy="12"
                    r="6"
                    fill="#F79E1B"
                    fillOpacity="0.9"
                  />
                </svg>
              </span>
              <span
                className="payment-badge payment-badge-amex"
                title="American Express"
              >
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <text
                    x="19"
                    y="15"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8"
                    fontWeight="800"
                    fontFamily="sans-serif"
                  >
                    AMEX
                  </text>
                </svg>
              </span>
              <span className="payment-badge" title="PayPal">
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <path
                    d="M16 6h4.2c2.2 0 3.5 1.1 3.2 3-.4 2.4-2 3.5-4.3 3.5h-1.6l-.8 4.5h-2.5L16 6Z"
                    fill="#003087"
                  />
                  <path
                    d="M18.2 9h3.6c1.9 0 3 1 2.7 2.7-.3 2.1-1.7 3.1-3.8 3.1h-1.4l-.7 3.7h-2.2L18.2 9Z"
                    fill="#0079C1"
                    fillOpacity="0.88"
                  />
                </svg>
              </span>
              <span className="payment-badge" title="Diners Club">
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <circle cx="19" cy="12" r="6.5" fill="#0079BE" />
                  <rect
                    x="16.5"
                    y="7.5"
                    width="1.8"
                    height="9"
                    rx="0.9"
                    fill="#FFFFFF"
                  />
                  <rect
                    x="19.7"
                    y="7.5"
                    width="1.8"
                    height="9"
                    rx="0.9"
                    fill="#FFFFFF"
                  />
                </svg>
              </span>
              <span className="payment-badge" title="Discover">
                <svg viewBox="0 0 38 24" aria-hidden="true">
                  <text
                    x="19"
                    y="14"
                    textAnchor="middle"
                    fill="#1A1A1A"
                    fontSize="6.4"
                    fontWeight="800"
                    fontFamily="sans-serif"
                  >
                    DISCOVER
                  </text>
                  <path
                    d="M24 24c5.5-2.5 10-6 14-9v9H24Z"
                    fill="#F47216"
                  />
                </svg>
              </span>
            </div>

            <div className="footer-legal-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#shipping">Shipping Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>

          <div className="footer-giant-wordmark" aria-hidden="true">
            KALAHAMSA
          </div>
        </div>
      </footer>

      {/* SLIDE-OVER CART SIDEBAR */}
      <div
        className={`drawer-backdrop${cartOpen ? ' open' : ''}`}
        onClick={() => setCartOpen(false)}
        aria-hidden={!cartOpen}
      />
      <aside
        className={`side-drawer${cartOpen ? ' open' : ''}`}
        aria-label="Shopping Bag"
        aria-hidden={!cartOpen}
      >
        <div className="drawer-header">
          <h2 className="drawer-title">YOUR BAG</h2>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {cartDetails.length > 0 && (
          <div className="drawer-shipping-card">
            <div className="drawer-shipping-row">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
                <circle cx="7.5" cy="17.5" r="1.5" />
                <circle cx="17.5" cy="17.5" r="1.5" />
              </svg>
              <span>
                {remainingForFree > 0 ? (
                  <>
                    You&rsquo;re{' '}
                    <strong>{formatINR(remainingForFree)}</strong> away from
                    free delivery.
                  </>
                ) : (
                  <>
                    You&rsquo;ve unlocked <strong>free delivery!</strong>
                  </>
                )}
              </span>
            </div>
            <div className="drawer-perk-bar">
              <span
                className="drawer-perk-fill"
                style={{ width: `${freeDeliveryProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="drawer-body">
          {cartDetails.length > 0 ? (
            cartDetails.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="drawer-item"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="drawer-item-img"
                />
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <div>
                      <span className="drawer-item-collection">
                        {item.product.collection}
                      </span>
                      <button
                        type="button"
                        className="drawer-item-name"
                        onClick={() => {
                          setCartOpen(false)
                          openProductPage(item.product.id)
                        }}
                      >
                        {item.product.name}
                      </button>
                    </div>
                    <button
                      type="button"
                      className="drawer-icon-remove"
                      onClick={() =>
                        removeFromCart(item.productId, item.size)
                      }
                      aria-label={`Remove ${item.product.name}`}
                      title="Remove item"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                        <path d="M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </svg>
                    </button>
                  </div>
                  <span className="drawer-item-meta">Fit: {item.size}</span>
                  <div className="drawer-item-bottom">
                    <div className="qty-stepper qty-stepper-sm">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.size, -1)
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.size, 1)
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <div className="drawer-item-prices">
                      <span className="drawer-item-price-old">
                        {formatINR(item.product.originalPrice * item.qty)}
                      </span>
                      <span className="drawer-item-price">
                        {formatINR(item.product.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="drawer-empty">
              <p>Your shopping bag is currently empty.</p>
              <button
                type="button"
                className="btn-view-all roll-btn"
                onClick={() => {
                  setCartOpen(false)
                  openCollectionPage('all')
                }}
              >
                <RollText text="Explore Collection" />
              </button>
            </div>
          )}
        </div>

        {cartDetails.length > 0 && (
          <div className="drawer-footer">
            {couponListOpen && (
              <div className="drawer-coupon-sheet">
                <div className="drawer-coupon-sheet-head">
                  <span>Available Coupons</span>
                  <button
                    type="button"
                    onClick={() => setCouponListOpen(false)}
                    aria-label="Close available coupons"
                  >
                    &times;
                  </button>
                </div>
                {AVAILABLE_COUPONS.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    className={`drawer-coupon-option${appliedCoupon === c.code ? ' active' : ''}`}
                    onClick={() => applyCouponCode(c.code)}
                  >
                    <div>
                      <span className="drawer-coupon-code">{c.code}</span>
                      <span className="drawer-coupon-desc">{c.desc}</span>
                    </div>
                    <span className="drawer-coupon-tag">{c.title}</span>
                  </button>
                ))}
              </div>
            )}

            <form className="drawer-coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                className="drawer-coupon-input"
                value={couponInput}
                onFocus={() => setCouponListOpen(true)}
                onClick={() => setCouponListOpen(true)}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Click to view or enter coupon"
                aria-label="Coupon code"
              />
              <button type="submit" className="drawer-coupon-btn">
                Apply
              </button>
            </form>
            {couponError && (
              <p className="drawer-coupon-msg error">{couponError}</p>
            )}
            {appliedCoupon && (
              <p className="drawer-coupon-msg success">
                {appliedCoupon} applied (−{formatINR(couponDiscount)})
              </p>
            )}

            <div className="drawer-summary-rows">
              <div className="drawer-summary-line">
                <span>Shipping</span>
                <span className="drawer-free-tag">
                  {remainingForFree === 0 ? 'FREE' : 'Calculated at checkout'}
                </span>
              </div>
              <div className="drawer-subtotal-row">
                <span>Subtotal</span>
                <strong>{formatINR(finalTotal)}</strong>
              </div>
            </div>
            <button
              type="button"
              className="drawer-checkout-btn roll-btn"
              onClick={() => setCartOpen(false)}
            >
              <RollText text="Proceed to Checkout" />
            </button>
          </div>
        )}
      </aside>

      {/* SLIDE-OVER WISHLIST SIDEBAR */}
      <div
        className={`drawer-backdrop${wishlistOpen ? ' open' : ''}`}
        onClick={() => setWishlistOpen(false)}
        aria-hidden={!wishlistOpen}
      />
      <aside
        className={`side-drawer${wishlistOpen ? ' open' : ''}`}
        aria-label="Wishlist"
        aria-hidden={!wishlistOpen}
      >
        <div className="drawer-header">
          <div>
            <span className="collections-eyebrow">Saved Pieces</span>
            <h2 className="drawer-title">
              Wishlist ({wishlistProducts.length})
            </h2>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          {wishlistProducts.length > 0 ? (
            wishlistProducts.map((product) => (
              <div key={product.id} className="drawer-item">
                <img
                  src={product.image}
                  alt={product.name}
                  className="drawer-item-img"
                />
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <div>
                      <span className="drawer-item-collection">
                        {product.collection}
                      </span>
                      <button
                        type="button"
                        className="drawer-item-name"
                        onClick={() => {
                          setWishlistOpen(false)
                          openProductPage(product.id)
                        }}
                      >
                        {product.name}
                      </button>
                    </div>
                    <button
                      type="button"
                      className="drawer-icon-remove"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                        <path d="M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </svg>
                    </button>
                  </div>
                  <div className="drawer-item-bottom">
                    <div className="drawer-item-prices">
                      <span className="drawer-item-price-old">
                        {formatINR(product.originalPrice)}
                      </span>
                      <span className="drawer-item-price">
                        {formatINR(product.price)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-add-cart roll-btn"
                      onClick={() => moveWishlistToCart(product.id)}
                    >
                      <RollText text="Move to Cart" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="drawer-empty">
              <p>Your wishlist is empty. Save your favorite weaves here.</p>
              <button
                type="button"
                className="btn-view-all roll-btn"
                onClick={() => {
                  setWishlistOpen(false)
                  openCollectionPage('all')
                }}
              >
                <RollText text="Browse Pieces" />
              </button>
            </div>
          )}
        </div>

        {wishlistProducts.length > 0 && (
          <div className="drawer-footer">
            <button
              type="button"
              className="drawer-checkout-btn roll-btn"
              onClick={() => {
                wishlistProducts.forEach((p) => moveWishlistToCart(p.id))
              }}
            >
              <RollText text="Move All to Cart" />
            </button>
          </div>
        )}
      </aside>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with Kalahamsa on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.39 1.3-1.93 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.47.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
        </svg>
      </a>
    </>
  )
}

export default App
