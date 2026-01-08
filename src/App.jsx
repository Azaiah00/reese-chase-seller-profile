import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  ArrowUp, 
  ArrowUpRight,
  Camera, 
  Layout, 
  Calendar,
  CheckCircle,
  DollarSign,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Wrench,
  PartyPopper,
  Heart,
  Star,
  Clock,
  Target,
  TrendingUp,
  Home,
  FileText,
  BarChart3,
  MessageCircle,
  BookOpen,
  Calculator,
  HelpCircle
} from 'lucide-react'
import NetSheetCalculator from './components/NetSheetCalculator'
import Glossary from './components/Glossary'
import SmartSellTimeline from './components/SmartSellTimeline'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Virtual Staging Before/After Slider Component
const VirtualStagingSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const updateSliderPosition = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    updateSliderPosition(e.clientX)
  }

  const handleTouchStart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
    if (e.touches[0]) {
      updateSliderPosition(e.touches[0].clientX)
    }
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e) => {
      e.preventDefault()
      updateSliderPosition(e.clientX)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    const handleTouchMove = (e) => {
      e.preventDefault()
      if (e.touches[0]) {
        updateSliderPosition(e.touches[0].clientX)
      }
    }

    const handleTouchEnd = () => {
      setIsDragging(false)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('touchmove', handleTouchMove, { passive: false })
    document.addEventListener('touchend', handleTouchEnd)
    document.addEventListener('touchcancel', handleTouchEnd)
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
      document.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [isDragging])

  const handleContainerClick = (e) => {
    if (e.target.closest('.slider-handle')) return
    if (isDragging) return
    updateSliderPosition(e.clientX)
  }

  return (
    <div 
      ref={containerRef}
      className="slider-container relative w-full h-[500px] md:h-[600px] cursor-col-resize select-none rounded-2xl overflow-hidden shadow-pink-xl"
      onClick={handleContainerClick}
      onTouchStart={(e) => {
        if (e.target.closest('.slider-handle')) return
        if (isDragging) return
        if (e.touches[0]) {
          updateSliderPosition(e.touches[0].clientX)
        }
      }}
    >
      {/* After Image (Background - Left Side) */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden">
        <img
          src="/images/public_images_virtual-staging-afte.PNG"
          alt="Room after virtual staging"
          className="w-full h-full object-cover"
          draggable={false}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 glass-card text-black px-4 py-2 rounded-lg font-semibold shadow-pink-md">
          After
        </div>
      </div>

      {/* Before Image (Clipped - Right Side) */}
      <div
        className="absolute inset-0 overflow-hidden rounded-2xl"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src="/images/public_images_virtual-staging-before.jpeg"
          alt="Empty room before virtual staging"
          className="w-full h-full object-cover"
          draggable={false}
          loading="lazy"
        />
        <div className="absolute top-4 right-4 glass-card text-black px-4 py-2 rounded-lg font-semibold shadow-pink-md">
          Before
        </div>
      </div>

      {/* Slider Line */}
      <div
        className="slider-handle absolute top-0 bottom-0 w-1 bg-white shadow-pink-xl z-10 cursor-col-resize"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-pink-lg flex items-center justify-center border-4 border-primary hover:scale-110 transition-all duration-300 hover:shadow-pink-xl">
          <div className="flex gap-1">
            <div className="w-1 h-4 bg-primary rounded-full"></div>
            <div className="w-1 h-4 bg-primary rounded-full"></div>
            <div className="w-1 h-4 bg-primary rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-card text-black px-4 py-2 rounded-lg text-sm font-semibold shadow-pink-md">
        ← Drag to compare →
      </div>
    </div>
  )
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFAQ, setActiveFAQ] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyAddress: '',
    timeline: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [formErrors, setFormErrors] = useState({})
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [activeChapter, setActiveChapter] = useState(null)
  const [showGlossary, setShowGlossary] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
      setShowBackToTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // GSAP Scroll Animations - Subtle parallax and fade effects
  useEffect(() => {
    // Parallax effect on hero section (subtle)
    const heroParallax = gsap.to('.hero', {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    })

    // Fade in animations for sections
    const sections = document.querySelectorAll('.fade-in-section')
    sections.forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    // Scale animations for cards (subtle)
    const cards = document.querySelectorAll('.scale-on-scroll')
    cards.forEach((card) => {
      gsap.from(card, {
        scale: 0.95,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      })
    })

    return () => {
      heroParallax.kill()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  // Handle escape key for modals
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        if (showSuccessModal) setShowSuccessModal(false)
        if (showPhotoModal) setShowPhotoModal(false)
      }
    }

    if (showSuccessModal || showPhotoModal) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [showSuccessModal, showPhotoModal])

  // Add FAQPage Schema for SEO
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does it take to sell a home?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typically, the home selling process takes 30-90 days from listing to closing, depending on market conditions, pricing strategy, and buyer financing. On average, homes in South Florida sell in 21-30 days when priced correctly and marketed effectively."
          }
        },
        {
          "@type": "Question",
          "name": "What are your commission fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Commission fees are typically 5-6% of the sale price, split between the listing and buyer's agent. This is negotiable and discussed during our initial consultation. What's important is the NET amount you walk away with."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to stage my home?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Virtual staging is included with every listing and is often more effective than traditional staging. It's cost-effective, allows multiple design styles, and attracts online clicks without the hassle of moving furniture in and out."
          }
        },
        {
          "@type": "Question",
          "name": "What if my home doesn't sell?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "This is rare when priced correctly and marketed effectively. However, if your home doesn't sell within the expected timeframe, we'll analyze the feedback, adjust our strategy, and potentially recommend pricing adjustments or improvements."
          }
        },
        {
          "@type": "Question",
          "name": "How do you determine the listing price?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We conduct a comprehensive Comparative Market Analysis (CMA) that looks at recent sales, active listings, and market trends in your area. We also consider your home's unique features, condition, and current market conditions."
          }
        },
        {
          "@type": "Question",
          "name": "What repairs do I need to make before listing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We'll walk through your home together and identify any necessary repairs vs. cosmetic improvements. Major issues (roof, HVAC, foundation) should typically be addressed, while minor cosmetic items can often be handled during negotiations."
          }
        },
        {
          "@type": "Question",
          "name": "Can I sell my home while buying another?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely! We can coordinate both transactions using strategies like post-settlement occupancy (rent-back), bridge financing, or contingency clauses. Many sellers do this successfully."
          }
        },
        {
          "@type": "Question",
          "name": "What are closing costs for sellers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Seller closing costs typically include commission fees (5-6%), transfer taxes, title insurance, prorated property taxes, and any negotiated repairs or concessions. These typically range from 8-10% of the sale price total."
          }
        },
        {
          "@type": "Question",
          "name": "How do you market my home?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our Proven Marketing Plan includes professional HDR photography, floor plans, virtual staging, MLS listing, Coming Soon campaign to build buyer interest, open houses with aggressive follow-up, social media promotion, and our extensive network of buyer agents."
          }
        },
        {
          "@type": "Question",
          "name": "What happens after I accept an offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "After acceptance, we manage the entire process: inspections, appraisals, negotiations, paperwork, and coordination with title company and lenders until closing. Our average closing time is 30 days."
          }
        }
      ]
    }

    // Remove existing FAQ schema if any
    const existingSchema = document.getElementById('faq-schema')
    if (existingSchema) {
      existingSchema.remove()
    }

    // Add FAQ schema
    const script = document.createElement('script')
    script.id = 'faq-schema'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(faqSchema)
    document.head.appendChild(script)

    return () => {
      const schema = document.getElementById('faq-schema')
      if (schema) schema.remove()
    }
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
    setActiveChapter(sectionId)
  }

  const handleOpenGlossary = () => {
    console.log('Opening glossary')
    setShowGlossary(true)
    // Scroll to top when glossary opens
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCloseGlossary = () => {
    console.log('Closing glossary')
    setShowGlossary(false)
  }

  // Load Google Maps script dynamically
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY || 'AIzaSyBCsPHXj76xFdWuXs2OOZn3YV8-jYmoYLE'
    
    if (!window.google && !document.querySelector('script[src*="maps.googleapis.com"]')) {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&loading=async`
      script.async = true
      script.defer = true
      
      // Add error handling
      script.onerror = () => {
        console.error('Failed to load Google Maps JavaScript API. Please check:')
        console.error('1. Maps JavaScript API is enabled in Google Cloud Console')
        console.error('2. Places API is enabled in Google Cloud Console')
        console.error('3. API key is valid and has proper restrictions')
      }
      
      document.head.appendChild(script)
    }
  }, [])

  // Initialize Google Places Autocomplete for property address
  useEffect(() => {
    let autocomplete = null
    const inputId = 'propertyAddress'

    const initAutocomplete = () => {
      // Wait for input to be in DOM
      const input = document.getElementById(inputId)
      if (!input) return false

      // Check if already initialized
      if (input.dataset.autocompleteInitialized === 'true') return true

      // Check if Google Maps is loaded and APIs are available
      if (window.google && window.google.maps) {
        // Check if Places API is available
        if (!window.google.maps.places) {
          console.warn('Google Maps Places API not loaded. Make sure Places API is enabled in Google Cloud Console.')
          return false
        }

        try {
          // Create autocomplete instance - this should NOT interfere with typing
          autocomplete = new window.google.maps.places.Autocomplete(input, {
            types: ['address'],
            componentRestrictions: { country: ['us'] },
            fields: ['formatted_address', 'address_components', 'geometry']
          })
          
          // Only update on place selection from dropdown, not while typing
          autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace()
            if (place && place.formatted_address) {
              // Update React state when user selects from dropdown
              setFormData(prev => ({ ...prev, propertyAddress: place.formatted_address }))
              // Clear any existing error
              if (formErrors.propertyAddress) {
                setFormErrors(prev => ({ ...prev, propertyAddress: '' }))
              }
            }
          })
          
          // Mark as initialized
          input.dataset.autocompleteInitialized = 'true'
          console.log('Google Places Autocomplete initialized successfully')
          return true
        } catch (error) {
          console.error('Error initializing autocomplete:', error)
          if (error.message && error.message.includes('ApiNotActivatedMapError')) {
            console.error('Maps JavaScript API is not enabled. Please enable it in Google Cloud Console.')
          }
          return false
        }
      }
      return false
    }

    // Wait for Google Maps to load before trying to initialize
    const waitForGoogleMaps = () => {
      if (window.google && window.google.maps) {
        // Google Maps is loaded, try to initialize
        let attempts = 0
        const maxAttempts = 20
        const tryInit = () => {
          attempts++
          if (initAutocomplete() || attempts >= maxAttempts) {
            clearInterval(initInterval)
            if (attempts >= maxAttempts && !document.getElementById(inputId)?.dataset.autocompleteInitialized) {
              console.warn('Failed to initialize autocomplete after multiple attempts. Check API activation in Google Cloud Console.')
            }
          }
        }

        // Start trying immediately
        tryInit()
        
        // Also try periodically
        const initInterval = setInterval(tryInit, 500)
        return initInterval
      }
      return null
    }

    // Check immediately
    let initInterval = waitForGoogleMaps()
    
    // Also listen for when Google Maps loads
    const checkInterval = setInterval(() => {
      if (window.google && window.google.maps && !initInterval) {
        initInterval = waitForGoogleMaps()
        if (initInterval) {
          clearInterval(checkInterval)
        }
      }
    }, 1000)

    // Cleanup
    return () => {
      clearInterval(checkInterval)
      if (initInterval) {
        clearInterval(initInterval)
      }
      if (autocomplete && window.google?.maps?.event) {
        try {
          window.google.maps.event.clearInstanceListeners(autocomplete)
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    }
  }, [formErrors.propertyAddress])

  // Track active chapter based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      // Sections in order as they appear on the page (matches sidebarChapters order)
      const sections = ['home', 'compass-marketing', 'services', 'smart-sell-timeline', 'financials', 'contact', 'relationship', 'faq', 'trust']
      const scrollPosition = window.scrollY + 300 // Offset to trigger before section top
      
      // If near the top, set activeChapter to null (home)
      if (window.scrollY < 200) {
        setActiveChapter(null)
        return
      }

      // Check sections from bottom to top to find the current one
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const sectionTop = section.offsetTop
          const sectionHeight = section.offsetHeight
          const sectionBottom = sectionTop + sectionHeight
          
          // Check if scroll position is within this section
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveChapter(sections[i])
            return
          }
        }
      }
      
      // Fallback: find the last section we've passed
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveChapter(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Check on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setFormSubmitted(false)
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errors = {}
    if (!formData.name.trim()) errors.name = 'Name is required'
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email'
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Phone is required'
    } else if (!/^[\d\s\-\(\)]+$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number'
    }
    if (!formData.timeline) errors.timeline = 'Please select a timeline'
    if (!formData.propertyAddress.trim()) errors.propertyAddress = 'Property address is required'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setFormSubmitted(true)
    
    // Netlify Forms integration
    const formDataToSubmit = new FormData()
    formDataToSubmit.append('form-name', 'seller-contact')
    formDataToSubmit.append('name', formData.name)
    formDataToSubmit.append('email', formData.email)
    formDataToSubmit.append('phone', formData.phone)
    formDataToSubmit.append('propertyAddress', formData.propertyAddress)
    formDataToSubmit.append('timeline', formData.timeline)

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataToSubmit).toString()
      })

      if (response.ok) {
        setShowSuccessModal(true)
        setFormData({ name: '', email: '', phone: '', propertyAddress: '', timeline: '' })
        setFormErrors({})
      } else {
        throw new Error('Form submission failed')
      }
    } catch (error) {
      // Fallback: still show success for better UX (Netlify will handle it)
      setShowSuccessModal(true)
      setFormData({ name: '', email: '', phone: '', propertyAddress: '', timeline: '' })
      setFormErrors({})
    } finally {
      setFormSubmitted(false)
    }
  }

  const closeSuccessModal = () => {
    setShowSuccessModal(false)
  }

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  // Sidebar navigation - matches actual page section order top to bottom
  const sidebarChapters = [
    { id: 'home', title: 'Home', icon: Home },
    { id: 'compass-marketing', title: 'Marketing', icon: Target },
    { id: 'services', title: 'Services', icon: Camera },
    { id: 'smart-sell-timeline', title: 'Timeline', icon: Clock },
    { id: 'financials', title: 'Financials', icon: DollarSign },
    { id: 'contact', title: 'Contact', icon: Mail },
    { id: 'relationship', title: 'Relationship', icon: Heart },
    { id: 'faq', title: 'FAQ', icon: HelpCircle },
    { id: 'trust', title: 'Why Us', icon: Star }
  ]
  
  // Mobile menu chapters - matches actual page section order
  const chapters = [
    { id: 'compass-marketing', title: 'Marketing' },
    { id: 'services', title: 'Services' },
    { id: 'smart-sell-timeline', title: 'Timeline' },
    { id: 'financials', title: 'Financials' },
    { id: 'contact', title: 'Contact' },
    { id: 'faq', title: 'FAQ' }
  ]

  // Show glossary page if toggled
  if (showGlossary) {
    console.log('Rendering glossary, showGlossary:', showGlossary)
    return <Glossary onBack={handleCloseGlossary} />
  }

  return (
    <div className="bg-black">
      {/* SIDEBAR NAVIGATION - Slim & Sleek */}
      <aside className="sidebar-nav" aria-label="Sidebar navigation">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center space-y-2"
        >
          {/* Navigation Items - Only actual sections */}
          {sidebarChapters.map((chapter, index) => {
            const Icon = chapter.icon
            return (
              <motion.button
                key={chapter.id}
                onClick={() => chapter.id === 'home' ? scrollToTop() : scrollToSection(chapter.id)}
                className={`sidebar-nav-item group ${activeChapter === chapter.id || (chapter.id === 'home' && activeChapter === null) ? 'active' : ''}`}
                aria-label={chapter.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={20} />
                <span className="sidebar-nav-tooltip">{chapter.title}</span>
                <span className="sidebar-nav-indicator"></span>
              </motion.button>
            )
          })}
        </motion.div>
      </aside>

      {/* STICKY NAVIGATION */}
      <nav 
        className={`sticky-nav ${isScrolled || mobileMenuOpen ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-container">
          <div className="flex items-center justify-between w-full">
            {/* Left Side - Reese Chase Name */}
            <button
              onClick={scrollToTop}
              className={`nav-logo ${isScrolled ? 'scrolled' : ''}`}
              aria-label="Reese Chase - Return to top"
            >
              Reese Chase<sup>®</sup>
            </button>

            {/* Right Side - CTA Button (Desktop) & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <div className="nav-cta-desktop">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="nav-cta"
                >
                  Get Started
                </button>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`mobile-menu-toggle ${isScrolled ? 'scrolled' : ''}`}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation - Enhanced with Glassmorphism */}
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4 space-y-3 glass-card rounded-2xl p-4 shadow-pink-md"
              role="navigation"
              aria-label="Mobile navigation"
            >
              {chapters.map((chapter) => (
              <button
                  key={chapter.id}
                  onClick={() => scrollToSection(chapter.id)}
                  className={`block w-full text-left font-semibold py-3 px-4 rounded-lg transition-all duration-300 ${
                    activeChapter === chapter.id
                      ? 'text-primary bg-white/30 shadow-pink-sm'
                      : 'text-navy hover:text-primary hover:bg-white/20'
                  }`}
                >
                  {chapter.title}
              </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full nav-cta mt-2"
              >
                Get Started
              </button>
            </motion.div>
          )}
        </div>
      </nav>

      {/* MAIN CONTENT - Offset for Sidebar */}
      <div className="lg:ml-20">
      {/* HERO SECTION - Restructured with About Content */}
      <section className="hero pt-20 sm:pt-24" id="home">
        <div className="hero-content items-start">
          {/* Left Column: Hero Text and Buttons */}
          <motion.div 
            className="hero-text flex flex-col w-full lg:w-auto"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 mb-3 sm:mb-4 border border-secondary rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase glass shadow-pink-sm w-fit">
              Real Estate Consultant at Compass
            </div>
            <h1 className="hero-title mb-3 sm:mb-4">
              Sell Your Home<br />
              <span className="text-secondary">on Your Terms</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-4 sm:mb-6 max-w-xl leading-relaxed">
              Specializing in Plantation, Fort Lauderdale & Pompano Beach<br/>
              Over $50 Million in Sales Across Broward County
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
              <a 
                href="#contact" 
                className="btn-pill btn-primary group text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 min-h-[44px] sm:min-h-[48px]"
              >
                Book Consultation
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-45 transition-transform" />
              </a>
            </div>
          </motion.div>
          
          {/* Right Column: Image (50%) + About Content (50%) */}
          <div className="flex flex-col gap-4 sm:gap-6 h-full w-full lg:w-auto mt-8 lg:mt-0">
            {/* Top: Profile Image */}
            <motion.div 
              className="hero-image flex-1 min-h-[300px] sm:min-h-[350px] md:min-h-[400px] w-full"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <img 
                src="/images/Reese_Chase_Profile.jpg" 
                alt="Reese Chase - Real Estate Consultant"
                className="w-full h-full object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-500"
                style={{ objectPosition: 'center 20%' }}
                onClick={() => setShowPhotoModal(true)}
              />
            </motion.div>
            
            {/* Bottom: About Content with Glassmorphism */}
            <motion.div 
              className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 flex-1 w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 sm:mb-4 tracking-tight text-white">
                About Reese
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
                I got my start in real estate by renovating investment properties and learning the ins and outs of buying and selling through hands-on experience. Today, I use that expertise to help sellers maximize their home's value by handling necessary repairs before listing, and to guide buyers through every step of the process—from negotiations to post-purchase remodeling. Born and raised in Plantation, Florida, I specialize in Plantation, Fort Lauderdale, and Pompano Beach, but have sold over $50 million in real estate across Broward County. Outside of work, I enjoy spending time on the water—boating and fishing are my favorite ways to relax and recharge.
              </p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <div className="p-3 sm:p-4 border border-gray-700/30 rounded-xl sm:rounded-2xl bg-gray-800/40 backdrop-blur-sm hover:bg-gray-800/60 transition-all duration-300 shadow-pink-sm hover:shadow-pink-md">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black mb-1 text-white">$50M+</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-bold">Total Sales</div>
                </div>
                <div className="p-3 sm:p-4 border border-gray-700/30 rounded-xl sm:rounded-2xl bg-gray-800/40 backdrop-blur-sm hover:bg-gray-800/60 transition-all duration-300 shadow-pink-sm hover:shadow-pink-md">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black mb-1 text-white">3</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-bold">Cities</div>
                </div>
                <div className="p-3 sm:p-4 border border-gray-700/30 rounded-xl sm:rounded-2xl bg-gray-800/40 backdrop-blur-sm hover:bg-gray-800/60 transition-all duration-300 shadow-pink-sm hover:shadow-pink-md">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black mb-1 text-white">100%</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-bold">Commitment</div>
                </div>
                <div className="p-3 sm:p-4 border border-gray-700/30 rounded-xl sm:rounded-2xl bg-gray-800/40 backdrop-blur-sm hover:bg-gray-800/60 transition-all duration-300 shadow-pink-sm hover:shadow-pink-md">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black mb-1 text-white">Broward</div>
                  <div className="text-[10px] sm:text-xs text-gray-300 uppercase tracking-wider font-bold">County</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION - Enhanced with Scroll Animations */}
      <section className="py-16 bg-gray-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="section-title mb-16">Experience</h2>
          </motion.div>
          <div className="flex flex-col divide-y divide-gray-800 border-t border-b border-gray-800">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center py-10 group hover:bg-gray-800 transition-all duration-300 px-4 rounded-lg hover:shadow-pink-sm"
            >
              <h3 className="text-3xl font-bold text-white group-hover:translate-x-2 transition-transform duration-300">Real Estate Consultant</h3>
              <div className="text-xl text-gray-400 mt-2 md:mt-0 font-mono">Compass • Hopkins Team • Present</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center py-10 group hover:bg-gray-800 transition-all duration-300 px-4 rounded-lg hover:shadow-pink-sm"
            >
              <h3 className="text-3xl font-bold text-white group-hover:translate-x-2 transition-transform duration-300">Investment Property Renovator</h3>
              <div className="text-xl text-gray-400 mt-2 md:mt-0 font-mono">South Florida • Started Career</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE - Thin strip with scrolling text */}
      <div className="marquee-container bg-black text-white py-3 border-y-0">
        <div className="marquee-content text-xl md:text-2xl font-bold uppercase tracking-widest flex gap-8">
          <span>• Get Your Free Consultation</span>
          <span>• $50M+ in Sales</span>
          <span>• Maximize Your Home Value</span>
          <span>• Expert Negotiation</span>
          <span>• Get Your Free Consultation</span>
          <span>• $50M+ in Sales</span>
          <span>• Maximize Your Home Value</span>
          <span>• Expert Negotiation</span>
        </div>
      </div>

      {/* COMPASS 3-PHASED MARKETING STRATEGY */}
      <section id="compass-marketing" className="pt-8 pb-16 bg-gray-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="mb-16 text-center"
          >
            <h2 className="section-title">
              The Compass 3-Phased<br />
              <span className="block mt-2">Marketing Strategy</span>
            </h2>
            <p className="section-subtitle mx-auto text-center">
              Three strategic launches, one exceptional sale. Your home. Your choice.
            </p>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8 md:p-12 border-2 border-secondary/20">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">Pre-Marketing Delivers Results</h3>
              <p className="text-gray-300 text-center mb-8 max-w-3xl mx-auto">
                Our data shows that Compass-sold homes that are pre-marketed before going live on other public websites see these advantages:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-black text-secondary mb-2">2.9%*</div>
                  <div className="text-lg font-bold text-white mb-1">Higher</div>
                  <div className="text-sm text-gray-300">Closing Price</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-black text-secondary mb-2">20%*</div>
                  <div className="text-lg font-bold text-white mb-1">Faster</div>
                  <div className="text-sm text-gray-300">to Contract</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-black text-secondary mb-2">30%*</div>
                  <div className="text-lg font-bold text-white mb-1">Less Likely</div>
                  <div className="text-sm text-gray-300">to Drop in Price</div>
                </motion.div>
              </div>
              <p className="text-xs text-gray-400 text-center mt-6">
                *Findings compare Compass pre-marketed listings vs. non-pre-marketed listings from January 1, 2024 - December 31, 2024
              </p>
            </div>
          </motion.div>

          {/* Three Phases */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Phase 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-bento p-8"
            >
              <div className="text-sm font-mono font-bold text-secondary mb-4">PHASE 1</div>
              <h3 className="text-2xl font-bold text-white mb-4">Generate Early Demand</h3>
              <div className="text-lg font-semibold text-secondary mb-4">LAUNCH AS COMPASS PRIVATE EXCLUSIVE</div>
              <p className="text-gray-300 leading-relaxed">
                Just as many companies test products with a smaller audience before launch, listing your home as a Private Exclusive allows you to showcase your home to our network of top agents and clients. Use this time to test your price, get feedback, and make adjustments before going public.
              </p>
            </motion.div>

            {/* Phase 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-bento p-8"
            >
              <div className="text-sm font-mono font-bold text-secondary mb-4">PHASE 2</div>
              <h3 className="text-2xl font-bold text-white mb-4">Build Anticipation</h3>
              <div className="text-lg font-semibold text-secondary mb-4">LAUNCH AS A COMPASS COMING SOON</div>
              <p className="text-gray-300 leading-relaxed">
                Launch your listing first on Compass.com, where buyers can find it without seeing any days on market or price drop history. This early exposure builds anticipation and interest for your home before it goes live on other sites.
              </p>
            </motion.div>

            {/* Phase 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card-bento p-8"
            >
              <div className="text-sm font-mono font-bold text-secondary mb-4">PHASE 3</div>
              <h3 className="text-2xl font-bold text-white mb-4">Sell Better</h3>
              <div className="text-lg font-semibold text-secondary mb-4">LAUNCH ON PUBLIC WEBSITES</div>
              <p className="text-gray-300 leading-relaxed">
                Armed with valuable feedback and maximum demand from agents and buyers, we're positioned to launch your home on the MLS and third-party sites with the best possible outcome.
              </p>
            </motion.div>
          </div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
            <div className="card-bento p-8">
              <h4 className="text-xl font-bold text-white mb-4">Home Not Market-Ready?</h4>
              <p className="text-gray-300 mb-4">
                Renovations and staging take time — and can delay your ability to list.
              </p>
              <div className="text-lg font-semibold text-secondary mb-2">OUR SOLUTION</div>
              <p className="text-gray-300">
                Listing first as a Compass Private Exclusive buys you time. Begin testing your price with a select audience and attract buyer interest while your home updates are still underway.
              </p>
            </div>
            <div className="card-bento p-8">
              <h4 className="text-xl font-bold text-white mb-4">Don't Want A Public Open House?</h4>
              <p className="text-gray-300 mb-4">
                Hosting traditional open houses often means giving up your time, comfort, and privacy.
              </p>
              <div className="text-lg font-semibold text-secondary mb-2">OUR SOLUTION</div>
              <p className="text-gray-300">
                Preview your home to serious buyers and build demand by listing as a Coming Soon — so you can schedule private showings on your own terms, without the stress of open house foot traffic.
              </p>
            </div>
          </motion.div>

          {/* CTA Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="card-bento p-8 md:p-12"
          >
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Let's Connect</h3>
              <p className="text-gray-300 mb-8">
                Learn more about how the Compass 3-Phased Marketing Strategy can help you sell your home on your terms.
              </p>
              <form
                name="compass-marketing"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.target)
                  fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                  }).then(() => {
                    alert('Thank you! We\'ll be in touch soon.')
                    e.target.reset()
                  })
                }}
              >
                <input type="hidden" name="form-name" value="compass-marketing" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name *"
                    required
                    className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone *"
                    required
                    className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-secondary"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary-hover transition-colors shadow-pink-lg hover:shadow-pink-xl"
                >
                  Submit
                </button>
              </form>
              <p className="text-xs text-gray-400 mt-6">
                By submitting this form you agree that Compass, its affiliates or associated third parties may contact you, including with calls or texts by automated means. You also agree to our Terms of Service and Privacy Policy. Message/data rates may apply. Consent is not a condition to access real estate services.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES BENTO GRID */}
      <section id="services" className="py-16 bg-black">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="section-title text-white">Comprehensive Services</h2>
            <p className="section-subtitle text-gray-300 mx-auto">
              A strategic, data-driven approach to selling your home for top dollar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 001: Strategic Consultation */}
            <div className="card-bento p-8 group rounded-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm font-mono font-bold text-gray-400">(001)</span>
                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Strategic Consultation</h3>
              <p className="text-gray-300 mb-6">
                We start by reviewing your goals, timeline, and conducting a comprehensive market analysis.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">• Goals & Timeline Review</li>
                <li className="flex items-center gap-2">• Comprehensive Market Analysis</li>
                <li className="flex items-center gap-2">• Net Proceeds Calculation</li>
              </ul>
            </div>

            {/* Card 002: Property Prep */}
            <div className="card-bento p-8 group rounded-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm font-mono font-bold text-gray-400">(002)</span>
                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Property Prep & Staging</h3>
              <p className="text-gray-300 mb-6">
                Decluttering, repairs, and leveraging our "Virtual Staging Advantage" to transform your home.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">• Walkthrough & Repair List</li>
                <li className="flex items-center gap-2">• Virtual Staging Included</li>
                <li className="flex items-center gap-2">• Curb Appeal Enhancement</li>
              </ul>
            </div>

            {/* Card 003: Pricing Strategy */}
            <div className="card-bento p-8 group rounded-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm font-mono font-bold text-gray-400">(003)</span>
                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Pricing Strategy</h3>
              <p className="text-gray-300 mb-6">
                Positioning your home to attract the maximum pool of buyers using data-driven insights.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">• Data-Driven Pricing</li>
                <li className="flex items-center gap-2">• Market Trend Analysis</li>
                <li className="flex items-center gap-2">• Competitive Positioning</li>
              </ul>
            </div>

            {/* Card 004: Elite Marketing */}
            <div className="card-bento p-8 group md:col-span-2 rounded-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm font-mono font-bold text-gray-400">(004)</span>
                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Elite Marketing Suite</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                   <Camera className="w-8 h-8 mb-3 text-secondary" />
                   <h4 className="font-bold mb-2 text-white">Pro Photography</h4>
                   <p className="text-sm text-gray-300">HDR editorial-grade photos that make your home stand out.</p>
                </div>
                <div>
                   <Layout className="w-8 h-8 mb-3 text-secondary" />
                   <h4 className="font-bold mb-2 text-white">Floor Plans</h4>
                   <p className="text-sm text-gray-300">Helping buyers visualize the flow and layout.</p>
                </div>
                <div>
                   <Calendar className="w-8 h-8 mb-3 text-secondary" />
                   <h4 className="font-bold mb-2 text-white">Open Houses</h4>
                   <p className="text-sm text-gray-300">Strategic events to convert lookers into offers.</p>
                </div>
              </div>
            </div>

            {/* Card 005: Launch & Closing */}
            <div className="card-bento p-8 group rounded-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="text-sm font-mono font-bold text-gray-400">(005)</span>
                <ArrowUpRight className="w-6 h-6 text-gray-300 group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Launch to Closing</h3>
              <p className="text-gray-300 mb-6">
                From "Coming Soon" buzz to final negotiations and closing day.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">• Pre-Market Buzz</li>
                <li className="flex items-center gap-2">• Expert Negotiation</li>
                <li className="flex items-center gap-2">• Smooth Closing</li>
              </ul>
            </div>
          </div>

          {/* VIRTUAL STAGING FEATURE */}
          <div 
            id="virtual-staging"
            className="mt-24 scroll-mt-24"
          >
            <h3 className="text-3xl md:text-4xl font-black text-center mb-12 text-white">Virtual Staging Mastery</h3>
            
            <div className="card-bento p-2 md:p-4 bg-gray-900 rounded-3xl shadow-pink-lg">
               <VirtualStagingSlider />
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
                <div className="p-8 border border-gray-700 rounded-xl bg-gray-800 hover:shadow-pink-md transition-all duration-300">
                  <h4 className="text-xl font-bold mb-4 text-white">Traditional Staging</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-gray-300"><X size={18} className="text-red-400" /> High Cost ($$$)</li>
                    <li className="flex items-center gap-3 text-gray-300"><X size={18} className="text-red-400" /> Intrusive & Slow</li>
                    <li className="flex items-center gap-3 text-gray-300"><X size={18} className="text-red-400" /> One Style Only</li>
                  </ul>
                </div>
                <div className="p-8 bg-secondary text-white rounded-xl shadow-pink-lg hover:shadow-pink-xl transition-all duration-300">
                  <h4 className="text-xl font-bold mb-4 text-white">Our Virtual Method</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-white"><CheckCircle size={18} className="text-green-400" /> Fast & Efficient</li>
                    <li className="flex items-center gap-3 text-white"><CheckCircle size={18} className="text-green-400" /> Unlimited Styles</li>
                  </ul>
                </div>
            </div>
          </div>
        </div>
      </section>

      <section id="smart-sell-timeline" className="py-20 bg-gray-900">
        <div className="container">
          <SmartSellTimeline />
        </div>
      </section>

      {/* STRATEGIC FINANCIALS SECTION */}
      <section id="financials" className="py-20 bg-gray-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="section-title">Strategic Financials</h2>
          </motion.div>

          <motion.div
            className="max-w-4xl mx-auto space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Buyer's Agent Compensation Section */}
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-8 border-2 border-secondary/20">
              <h4 className="text-2xl font-bold text-white mb-6">Understanding Buyer's Agent Compensation</h4>
              
              <div className="space-y-6">
                <div className="bg-gray-800 rounded-lg p-6">
                  <h5 className="text-xl font-bold text-white mb-4">The NAR Lawsuit Verdict & What It Means for You</h5>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    Following the recent <span className="tooltip-trigger" data-tooltip="National Association of Realtors (NAR): The largest trade association for real estate professionals in the United States. The recent lawsuit settlement changed how buyer's agent commissions are handled.">NAR</span> lawsuit settlement, sellers now have more flexibility in how they structure compensation for buyer's agents. 
                  </p>
                  <div className="bg-gray-900 rounded-lg p-6 mb-4">
                    <h6 className="font-bold text-white mb-3">Understanding the Lawsuit</h6>
                    <p className="text-gray-300 leading-relaxed mb-3">
                      The NAR lawsuit was filed by home sellers who claimed that the traditional practice of sellers paying both the listing agent and buyer's agent commission was anti-competitive and kept commission rates artificially high. The lawsuit alleged that the requirement to offer buyer's agent compensation (which was previously mandatory in many MLS systems) limited sellers' ability to negotiate commission structures.
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      As part of the settlement, the NAR agreed to change its rules, making it clear that <strong>sellers are no longer required to offer compensation to buyer's agents</strong>. This gives sellers more flexibility, but it's important to understand the implications of this change.
                    </p>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    However, <strong>offering compensation to the buyer's agent remains the industry standard</strong> and is highly recommended for several strategic reasons.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    <strong>Important:</strong> You are NOT required to compensate the buyer's agent, but doing so significantly increases your chances of selling quickly and for top dollar. Here's why:
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                    <h5 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                      <CheckCircle className="text-green-600" size={24} />
                      Pros of Compensating Buyer's Agent
                    </h5>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Maximum Exposure:</strong> More buyer agents will show your home when they know they'll be compensated</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Faster Sales:</strong> Your home gets shown more often, leading to quicker offers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Higher Sale Prices:</strong> More competition among buyers typically results in better offers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Industry Standard:</strong> Most buyers expect their agent to be compensated, making your home more attractive</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Better Qualified Buyers:</strong> Buyer's agents typically work with pre-approved, serious buyers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Professional Representation:</strong> Buyer's agents help ensure smooth transactions and fewer issues</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-200">
                    <h5 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                      <span className="text-yellow-600">⚠</span>
                      Cons of NOT Compensating Buyer's Agent
                    </h5>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Limited Showings:</strong> Many buyer's agents may skip showing your home if they won't be compensated</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Longer Time on Market:</strong> Fewer showings mean fewer offers and longer wait times</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Lower Offers:</strong> Less competition can result in lower sale prices</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Buyer Pays Commission:</strong> Buyers may need to pay their agent out of pocket, reducing their offer amount</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Fewer Qualified Buyers:</strong> Some buyers may not be able to afford both the home and their agent's commission</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-600 mt-1">✗</span>
                        <span><strong>Market Disadvantage:</strong> Your home competes against others that DO offer buyer's agent compensation</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-secondary/10 rounded-lg p-6 border-2 border-secondary/30">
                  <h5 className="text-xl font-bold text-white mb-3">Our Recommendation</h5>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    <strong>We strongly recommend offering buyer's agent compensation (typically 2.5-3% of the sale price)</strong> because:
                  </p>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>It's the industry standard in the South Florida market and what most buyers and their agents expect</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>The cost is typically offset by receiving higher offers and selling faster</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>It maximizes your home's exposure to the largest pool of qualified buyers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>It makes your home more competitive against other listings</span>
                    </li>
                  </ul>
                  <p className="text-gray-300 leading-relaxed mt-4">
                    <strong>Remember:</strong> The goal is to maximize your NET proceeds. While compensating the buyer's agent is an expense, it typically results in a higher sale price and faster sale, which benefits you overall. We'll discuss the best compensation structure for your specific situation during our consultation. <strong>Ask me more about buyer's agent compensation and how it affects your sale.</strong>
                  </p>
                </div>
              </div>
            </div>

            <h3 className="text-3xl font-bold text-center text-white mb-6 mt-12">
              Understanding Buyer Concessions: What to Expect in Your Offer
            </h3>

            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-8">
              <div className="flex items-start gap-4 mb-6">
                <DollarSign className="text-secondary mt-1 flex-shrink-0" size={32} />
                <div>
                  <h4 className="text-2xl font-bold text-white mb-4">What Are Buyer Concessions?</h4>
                  <p className="text-gray-300 text-lg leading-relaxed mb-4">
                    Buyer concessions are credits or financial contributions that a buyer may request from you, the seller, 
                    as part of their offer. These concessions help buyers cover closing costs, prepaid expenses, or other 
                    transaction-related fees. It's important to understand that buyers may request concessions in their offer, 
                    and this is a common practice in real estate transactions.
                  </p>
                </div>
          </div>
        </div>

            <div className="bg-gray-800 border-2 border-secondary/20 rounded-xl p-8 mb-6">
              <h4 className="text-2xl font-bold text-white mb-4">Why Buyers Request Concessions</h4>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Buyers may request concessions for several reasons:
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1 font-bold">•</span>
                  <span><strong>Limited Cash Reserves:</strong> Many buyers, especially first-time homebuyers, may have enough for a down payment but need help covering closing costs, which can range from 2-5% of the purchase price.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1 font-bold">•</span>
                  <span><strong>Rate Buydowns:</strong> Buyers may request concessions to buy down their mortgage interest rate, making their monthly payments more affordable.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1 font-bold">•</span>
                  <span><strong>Prepaid Expenses:</strong> Buyers often need to prepay property taxes, homeowners insurance, and HOA fees at closing, which can add up to thousands of dollars.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1 font-bold">•</span>
                  <span><strong>Repairs or Improvements:</strong> After a home inspection, buyers may request concessions to cover necessary repairs or desired improvements rather than asking you to complete the work.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary mt-1 font-bold">•</span>
                  <span><strong>Competitive Market Strategy:</strong> In competitive markets, buyers may use concessions as a way to make their offer more attractive while still getting financial assistance.</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-8">
              <h4 className="text-2xl font-bold text-navy mb-4">What This Means for You as a Seller</h4>
              <p className="text-gray-700 text-lg leading-relaxed">
                When a buyer requests concessions, it's typically negotiated as part of the offer. The concession amount 
                is usually deducted from your net proceeds at closing. It's important to evaluate each offer holistically - 
                sometimes an offer with concessions may still result in a better net outcome than an offer without them, 
                especially if the purchase price is higher. We'll help you analyze each offer to determine what works best 
                for your situation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* NET SHEET CALCULATOR */}
      <NetSheetCalculator />

      {/* Glossary Promotion After Calculators */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gray-900 rounded-2xl shadow-xl p-8 md:p-10 border-2 border-secondary/20 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mb-16"></div>
              
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center justify-center gap-2 bg-primary/10 text-amber-50 px-5 py-2.5 rounded-full mb-5 font-semibold">
                  <FileText size={20} className="text-amber-50" />
                  <span>Seller Education</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-accent mb-4">
                  Confused by Terms Like "Net Proceeds" or "Transfer Tax"?
                </h3>
                <p className="text-lg text-amber-50 mb-3 leading-relaxed max-w-2xl mx-auto">
                  You just used our calculator, but do you know what all those line items mean? Our <strong>Seller's Real Estate Glossary</strong> breaks down every term you need to understand.
                </p>
                <p className="text-amber-50 mb-6">
                  Learn the language of real estate so you can make informed decisions and ask the right questions.
                </p>
                <button
                  type="button"
                  onClick={handleOpenGlossary}
                  className="cta-button primary text-base px-6 py-3 inline-flex items-center gap-2"
                  style={{ cursor: 'pointer' }}
                >
                  <FileText size={18} />
                  View Seller's Glossary
                </button>
                      </div>
            </div>
              </motion.div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-gradient-to-br from-navy to-navy-dark text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Ready to Find Out Your Home's Value?</h2>
            <p className="text-xl text-accent max-w-2xl mx-auto mb-4">
              "All we ask from you is your loyalty. In return, you get our 100% commitment and expertise."
            </p>
            <p className="text-lg text-accent max-w-3xl mx-auto">
              Let's work together! Set up a 30-minute, no-obligation seller consultation with me, your realtor. 
              No pressure, just a great conversation about your goals and how we can maximize your home's value.
            </p>
          </motion.div>

          {/* What's Included Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="glass-card rounded-xl p-8 shadow-pink-md">
              <h3 className="text-2xl font-bold mb-6 text-center">What's Included in Your Free Seller Consultation:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start gap-3">
                  <Target size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>Comprehensive Market Analysis</strong> - Get an accurate estimate of your home's value with a detailed CMA</span>
                </div>
                <div className="flex items-start gap-3">
                  <DollarSign size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>Net Proceeds Calculation</strong> - Understand exactly how much you'll walk away with after closing</span>
                </div>
                <div className="flex items-start gap-3">
                  <BarChart3 size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>South Florida Market Insights</strong> - Learn current market conditions and pricing strategies</span>
                </div>
                <div className="flex items-start gap-3">
                  <Home size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>Home Preparation Plan</strong> - Get recommendations on repairs, staging, and improvements</span>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>Marketing Strategy Review</strong> - See how we'll market your home to get top dollar</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>Timeline Planning</strong> - Understand the selling process and realistic timelines</span>
                </div>
                <div className="flex items-start gap-3 md:col-span-2">
                  <MessageCircle size={24} className="text-primary-light flex-shrink-0 mt-0.5" />
                  <span className="text-gray-200"><strong>All Your Questions Answered</strong> - Get expert answers about selling, the South Florida market, commissions, staging, and the entire process</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-gray-900 rounded-xl shadow-pink-2xl p-4 sm:p-6 md:p-8 lg:p-12 glass-strong">
              <form
                name="seller-contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                className="space-y-4 sm:space-y-6"
                onSubmit={handleSubmit}
              >
                <input type="hidden" name="form-name" value="seller-contact" />
                <p style={{ display: 'none' }}>
                  <label>
                    Don't fill this out if you're human: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent bg-white text-gray-900 text-base sm:text-base min-h-[44px] sm:min-h-[48px] ${
                        formErrors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="John Smith"
                      style={{ fontSize: '16px' }}
                    />
                    {formErrors.name && <span className="text-red-400 text-sm mt-1 block">{formErrors.name}</span>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent bg-white text-gray-900 text-base sm:text-base min-h-[44px] sm:min-h-[48px] ${
                        formErrors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="john@example.com"
                      style={{ fontSize: '16px' }}
                    />
                    {formErrors.email && <span className="text-red-400 text-sm mt-1 block">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                      Your Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent bg-white text-gray-900 text-base sm:text-base min-h-[44px] sm:min-h-[48px] ${
                        formErrors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="(703) 555-1234"
                      style={{ fontSize: '16px' }}
                    />
                    {formErrors.phone && <span className="text-red-400 text-sm mt-1 block">{formErrors.phone}</span>}
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-sm font-semibold text-white mb-2">
                      When are you thinking of selling? *
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent bg-white text-gray-900 text-base sm:text-base min-h-[44px] sm:min-h-[48px] ${
                        formErrors.timeline ? 'border-red-500' : 'border-gray-300'
                      }`}
                      style={{ fontSize: '16px' }}
                    >
                      <option value="">Select timeline</option>
                      <option value="asap">ASAP</option>
                      <option value="1-3">1-3 Months</option>
                      <option value="3-6">3-6 Months</option>
                      <option value="6-12">6-12 Months</option>
                      <option value="exploring">Just Exploring</option>
                    </select>
                    {formErrors.timeline && <span className="text-red-400 text-sm mt-1 block">{formErrors.timeline}</span>}
                  </div>
                </div>

                <div>
                  <label htmlFor="propertyAddress" className="block text-sm font-semibold text-white mb-2">
                    Property Address <span className="text-red-400">*</span>
                  </label>
                    <input
                      type="text"
                      id="propertyAddress"
                      name="propertyAddress"
                      value={formData.propertyAddress}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent bg-white text-gray-900 text-base sm:text-base min-h-[44px] sm:min-h-[48px] ${
                        formErrors.propertyAddress ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="123 Main St, City, State"
                      style={{ fontSize: '16px' }}
                      required
                    />
                    {formErrors.propertyAddress && <span className="text-red-400 text-sm mt-1 block">{formErrors.propertyAddress}</span>}
                </div>

                <button
                  type="submit"
                  className={`w-full cta-button primary text-base sm:text-lg py-3 sm:py-4 min-h-[44px] sm:min-h-[48px] focus:outline-none focus:ring-4 focus:ring-primary/50 focus:ring-offset-2 ${
                    formSubmitted ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={formSubmitted}
                  style={{ touchAction: 'manipulation' }}
                  aria-label="Submit seller consultation form"
                >
                  {formSubmitted ? 'Submitting...' : 'Schedule My Free Seller Consultation'}
                </button>

                <p className="text-sm text-gray-300 text-center">
                  We respect your privacy. Your information will never be shared.
                </p>
              </form>

              {/* Alternative Contact */}
              <div className="mt-8 pt-8 border-t border-gray-700">
                <p className="text-center text-gray-300 mb-4">Or contact us directly:</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <a href="https://www.compass.com/agents/reese-chase/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white hover:text-secondary transition-colors">
                    <Calendar size={20} />
                    <span>Schedule a Call</span>
                  </a>
                  <a href="tel:9544946845" className="flex items-center gap-2 text-white hover:text-secondary transition-colors">
                    <Phone size={20} />
                    <span>(954) 494-6845</span>
                  </a>
                  <a href="mailto:reese.chase@compass.com" className="flex items-center gap-2 text-white hover:text-secondary transition-colors">
                    <Mail size={20} />
                    <span>reese.chase@compass.com</span>
                  </a>
                </div>
                
                <div className="pt-6 border-t border-gray-700 mt-6">
                  <p className="text-center text-gray-300 mb-4">Connect with us</p>
                  <div className="flex justify-center gap-4">
                    <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                      <Instagram size={24} />
                    </a>
                    <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                      <Facebook size={24} />
                    </a>
                    <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                      <Linkedin size={24} />
                    </a>
                    <a href="#" className="text-gray-600 hover:text-primary transition-colors">
                      <Youtube size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Success Modal */}
          {showSuccessModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={closeSuccessModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="success-modal-title"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gray-900 rounded-xl p-8 max-w-md w-full text-center shadow-2xl border border-gray-700"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-center mb-4" aria-hidden="true">
                  <CheckCircle size={64} className="text-green-500" />
                </div>
                <h3 id="success-modal-title" className="text-2xl font-bold text-white mb-4">Thank You!</h3>
                <p className="text-gray-300 mb-6">
                  We've received your information and will be in touch soon to schedule your seller consultation.
                </p>
                <button
                  onClick={closeSuccessModal}
                  className="cta-button primary w-full focus:outline-none focus:ring-4 focus:ring-primary/50 focus:ring-offset-2"
                  aria-label="Close success message"
                >
                  Got It!
                </button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>

      {/* WELCOME TO THE FAMILY SECTION */}
      <section id="relationship" className="py-20 bg-gray-900">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Our Relationship Doesn't End at Closing</h2>
            <p className="section-subtitle mx-auto">
              When you work with us, you become part of our real estate family.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
              <motion.div 
                variants={fadeInUp}
                className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-6 sm:p-8 text-center hover:shadow-pink-lg transition-all duration-300 hover:-translate-y-2 border border-secondary/20"
                whileHover={{ scale: 1.03 }}
              >
              <div className="flex justify-center mb-4" aria-hidden="true">
                <Wrench size={48} className="text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Your Vendor Source</h3>
              <p className="text-gray-300 leading-relaxed">
                Need a great plumber, painter, or contractor? Our trusted vendor list is now your list. 
                We've vetted the best service providers in the South Florida area.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUp} 
              className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-6 sm:p-8 text-center hover:shadow-pink-lg transition-all duration-300 hover:-translate-y-2 border border-secondary/20"
              whileHover={{ scale: 1.03 }}
            >
              <div className="flex justify-center mb-4" aria-hidden="true">
                <PartyPopper size={48} className="text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Local Expertise</h3>
              <p className="text-gray-300 leading-relaxed">
                Born and raised in Plantation, Florida, I have deep roots in South Florida. I understand the unique characteristics of each neighborhood and what makes properties sell in Plantation, Fort Lauderdale, and Pompano Beach. You're not just a client—you're part of the community I serve.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUp} 
              className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-6 sm:p-8 text-center hover:shadow-pink-lg transition-all duration-300 hover:-translate-y-2 border border-secondary/20"
              whileHover={{ scale: 1.03 }}
            >
              <div className="flex justify-center mb-4" aria-hidden="true">
                <Heart size={48} className="text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3">Investment Property Expertise</h3>
              <p className="text-gray-300 leading-relaxed">
                My background in renovating investment properties gives me unique insight into what adds value and what buyers are looking for. I understand both the buying and selling side, which helps me maximize your home's value and guide you through every step of the process.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* COMPREHENSIVE FAQ SECTION */}
      <section id="faq" className="py-20 bg-black">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Everything you need to know about selling your home in South Florida
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                q: "How long does it take to sell a home?",
                a: "Typically, the home selling process takes 30-90 days from listing to closing, depending on market conditions, pricing strategy, and buyer financing. On average, homes in South Florida sell in 21-30 days when priced correctly and marketed effectively. As your real estate consultant, I'll provide you with a realistic timeline based on your specific property and current market conditions."
              },
              {
                q: "What are your commission fees?",
                a: "Commission fees are typically 5-6% of the sale price, split between the listing and buyer's agent. This is negotiable and discussed during our initial consultation. What's important is the NET amount you walk away with - and our marketing strategy and negotiation expertise often result in higher sale prices that more than offset the commission. Ask me more about how we structure our fees and the value we provide."
              },
              {
                q: "Do I need to stage my home?",
                a: "Virtual staging is included with every listing and is often more effective than traditional staging. It's cost-effective, allows multiple design styles, and attracts online clicks without the hassle of moving furniture in and out. We'll discuss whether your home needs staging during our consultation - sometimes decluttering and minor repairs are enough. Ask me more about our virtual staging advantage."
              },
              {
                q: "What if my home doesn't sell?",
                a: "This is rare when priced correctly and marketed effectively. However, if your home doesn't sell within the expected timeframe, we'll analyze the feedback, adjust our strategy, and potentially recommend pricing adjustments or improvements. Our aggressive marketing and network of buyers help ensure your home gets maximum exposure. Let's work together to ensure a successful sale."
              },
              {
                q: "How do you determine the listing price?",
                a: "We conduct a comprehensive Comparative Market Analysis (CMA) that looks at recent sales, active listings, and market trends in your area. We also consider your home's unique features, condition, and current market conditions. Our goal is to price it competitively to attract the maximum pool of buyers while maximizing your net proceeds. Ask me more about our pricing strategy."
              },
              {
                q: "What repairs do I need to make before listing?",
                a: "We'll walk through your home together and identify any necessary repairs vs. cosmetic improvements. Major issues (roof, HVAC, foundation) should typically be addressed, while minor cosmetic items can often be handled during negotiations. Sometimes, it's better to price accordingly rather than invest in improvements. We'll discuss this during our consultation."
              },
              {
                q: "Can I sell my home while buying another?",
                a: "Absolutely! We can coordinate both transactions using strategies like post-settlement occupancy (rent-back), bridge financing, or contingency clauses. Many sellers do this successfully. We'll discuss the best approach for your situation during our consultation. Let's work together to make both transactions smooth."
              },
              {
                q: "What are closing costs for sellers?",
                a: "Seller closing costs typically include commission fees (5-6%), transfer taxes, title insurance, prorated property taxes, and any negotiated repairs or concessions. These typically range from 8-10% of the sale price total. Use our Net Sheet Calculator to estimate your net proceeds - we'll walk through every line item so there are no surprises."
              },
              {
                q: "How do you market my home?",
                a: "Our Proven Marketing Plan includes professional HDR photography, floor plans, virtual staging, MLS listing, Coming Soon campaign to build buyer interest, open houses with aggressive follow-up, social media promotion, and our extensive network of buyer agents. We don't just list it - we create buzz and demand. Ask me more about our comprehensive marketing strategy."
              },
              {
                q: "What happens after I accept an offer?",
                a: "After acceptance, we manage the entire process: inspections, appraisals, negotiations, paperwork, and coordination with title company and lenders until closing. We'll keep you informed every step of the way and handle any issues that arise. Our average closing time is 30 days. You can focus on your next chapter while we handle the details."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-gray-900 rounded-lg p-6 cursor-pointer hover:shadow-pink-md transition-all duration-300 hover:-translate-y-1 border border-gray-800 focus-within:ring-2 focus-within:ring-secondary/50"
                onClick={() => toggleFAQ(index + 1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleFAQ(index + 1)
                  }
                }}
                aria-expanded={activeFAQ === index + 1}
                aria-controls={`faq-answer-${index + 1}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-accent text-lg pr-8">{faq.q}</h5>
                  <motion.div
                    animate={{ rotate: activeFAQ === index + 1 ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUp size={20} className="text-secondary flex-shrink-0" />
                  </motion.div>
                </div>
                {activeFAQ === index + 1 && (
                  <motion.p
                    id={`faq-answer-${index + 1}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-gray-300 mt-4 leading-relaxed"
                    role="region"
                    aria-live="polite"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Glossary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-primary/10 rounded-xl p-8 md:p-10 border-2 border-primary/30 shadow-xl max-w-3xl mx-auto relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-secondary/20 text-accent px-4 py-2 rounded-full mb-4 font-semibold text-sm">
                  <BookOpen size={18} />
                  <span>Knowledge is Power</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-accent mb-4">
                  Want to Learn the Terms Every Seller Needs to Know?
                </h3>
                <p className="text-lg text-gray-300 mb-2 leading-relaxed max-w-2xl mx-auto">
                  Don't let confusing real estate jargon catch you off guard. Our comprehensive <strong>Seller's Glossary</strong> explains every term you'll encounter during your home sale.
                </p>
                <p className="text-gray-400 mb-6 text-sm">
                  From "net proceeds" to "transfer taxes" - understand exactly what you're signing and what you're paying for.
                </p>
                <button
                  type="button"
                  onClick={handleOpenGlossary}
                  className="cta-button primary text-lg px-8 py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                  style={{ cursor: 'pointer' }}
                >
                  <BookOpen size={20} className="inline mr-2" />
                  Explore Seller's Real Estate Glossary
                </button>
                <p className="text-xs text-gray-400 mt-4">
                  Free • No sign-up required • Seller-focused terms only
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* KS TEAM ADVANTAGE / TRUST SECTION - MOVED TO END */}
      <section id="trust" className="py-20 bg-navy text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="section-title text-white">Why Work With Me?</h2>
            <p className="section-subtitle text-gray-300 mb-12">
              When you work with me, you're working with a real estate consultant at Compass who started by renovating investment properties and learned the ins and outs of buying and selling through hands-on experience. Born and raised in Plantation, Florida, I specialize in South Florida real estate.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              variants={fadeInUp} 
              className="glass-card rounded-xl p-4 sm:p-6 text-center hover:bg-gray-800/40 transition-all duration-300 border border-gray-700/30"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-secondary mb-2">$50M+</div>
              <div className="text-xs sm:text-sm text-gray-300 font-semibold">Total Sales</div>
            </motion.div>
            <motion.div 
              variants={fadeInUp} 
              className="glass-card rounded-xl p-4 sm:p-6 text-center hover:bg-gray-800/40 transition-all duration-300 border border-gray-700/30"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-secondary mb-2">3</div>
              <div className="text-xs sm:text-sm text-gray-300 font-semibold">Cities Served</div>
            </motion.div>
            <motion.div 
              variants={fadeInUp} 
              className="glass-card rounded-xl p-4 sm:p-6 text-center hover:bg-gray-800/40 transition-all duration-300 border border-gray-700/30"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-secondary mb-2">COMPASS</div>
              <div className="text-xs sm:text-sm text-gray-300 font-semibold">Hopkins Team</div>
            </motion.div>
            <motion.div 
              variants={fadeInUp} 
              className="glass-card rounded-xl p-4 sm:p-6 text-center hover:bg-gray-800/40 transition-all duration-300 border border-gray-700/30"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-secondary mb-2">BROWARD</div>
              <div className="text-xs sm:text-sm text-gray-300 font-semibold">County Expert</div>
            </motion.div>
          </motion.div>

          <motion.p
            className="text-center text-base sm:text-lg text-gray-200 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            I have the experience, the resources, and the market knowledge to ensure you get the best possible outcome for your home sale. With over $50 million in sales across Broward County, I understand the local market and what it takes to sell your home for top dollar.
            <strong> Let's work together to maximize your home's value!</strong>
          </motion.p>
        </div>
      </section>

      {/* Photo Modal */}
      {showPhotoModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setShowPhotoModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src="/images/Reese_Chase_Profile.jpg" 
              alt="Reese Chase - Real Estate Consultant"
              className="w-full h-auto rounded-lg shadow-2xl"
              loading="lazy"
            />
            <button
              onClick={() => setShowPhotoModal(false)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-4 focus:ring-white/50"
              aria-label="Close photo"
            >
              <X size={24} className="text-navy" />
            </button>
          </motion.div>
        </motion.div>
      )}

      </div>
      {/* FOOTER */}
      <footer className="bg-navy-dark text-white py-12 lg:ml-20">
        <div className="container">
          <div className="text-center space-y-4">
            <img 
              src="/images/reese-logo.png" 
              alt="Reese Chase Logo" 
              className="h-32 md:h-44 lg:h-56 mx-auto mb-6"
            />
            <p className="text-xl font-bold">Reese Chase | Real Estate Consultant</p>
            <p className="text-gray-400">Licensed in Florida • Serving Plantation, Fort Lauderdale & Pompano Beach</p>
            <p className="text-sm text-gray-500">Equal Housing Opportunity</p>
          </div>
        </div>
      </footer>

      {/* FLOATING CTA BUTTON */}
      {isScrolled && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => scrollToSection('contact')}
          className="floating-cta"
          aria-label="Get Your Free Consultation"
        >
          <span>Get Your Free Consultation</span>
        </motion.button>
      )}

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 bg-transparent border-none shadow-lg flex items-center justify-center text-primary hover:text-primary-light transition-colors z-50 focus:outline-none focus:ring-4 focus:ring-primary/50 focus:ring-offset-2 p-0"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={48} strokeWidth={2.5} />
        </motion.button>
      )}
    </div>
  )
}

export default App

