// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.toggle('hidden');
}

// Product data (in a real WordPress site, this would come from ACF fields)
const productData = {
  name: "Golden Elegance Necklace",
  id: "GH-NEK-001",
  category: "Jewelry",
  price: "₹12,500"
};

// All products data for filtering and searching
const allProducts = [
  { name: "Golden Elegance Necklace", category: "jewelry", element: null },
  { name: "Pearl Essence Earrings", category: "jewelry", element: null },
  { name: "Diamond Radiance Ring", category: "jewelry", element: null },
  { name: "Vintage Gold Bracelet", category: "jewelry", element: null },
  { name: "Rose Gold Pendant", category: "jewelry", element: null },
  { name: "Silk Harmony Dress", category: "clothing", element: null },
  { name: "Cashmere Comfort Cardigan", category: "clothing", element: null },
  { name: "Elegant Evening Blouse", category: "clothing", element: null },
  { name: "Luxury Wool Coat", category: "clothing", element: null }
];

// WhatsApp enquiry function with dynamic product data
function sendWhatsAppEnquiry() {
  const phoneNumber = '919778146251';
  const message = `Hi Golden Hues! I'm interested in the product: ${productData.name} (ID: ${productData.id}). Could you provide more details about pricing, availability, and shipping?`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
}

// Image gallery functionality
function changeMainImage(imageSrc, thumbnailElement) {
  const mainImage = document.getElementById('main-image');
  const thumbnails = document.querySelectorAll('.gallery-thumbnail');
  
  // Update main image with fade effect
  mainImage.style.opacity = '0';
  
  setTimeout(() => {
    mainImage.src = imageSrc;
    mainImage.style.opacity = '1';
  }, 150);
  
  // Update active thumbnail
  thumbnails.forEach(thumb => thumb.classList.remove('active'));
  thumbnailElement.classList.add('active');
}

// Search functionality
function searchProducts(query) {
  const searchTerm = query.toLowerCase().trim();
  const products = document.querySelectorAll('.product-card');
  let visibleCount = 0;
  
  products.forEach(product => {
    const productName = product.querySelector('h3').textContent.toLowerCase();
    const productDescription = product.querySelector('p').textContent.toLowerCase();
    
    if (searchTerm === '' || productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
      product.style.display = 'block';
      setTimeout(() => {
        product.classList.add('visible');
      }, 100);
      visibleCount++;
    } else {
      product.style.display = 'none';
      product.classList.remove('visible');
    }
  });
  
  updateResultsCounter(visibleCount);
  
  // Sync search inputs
  const desktopInput = document.getElementById('search-input-desktop');
  const mobileInput = document.getElementById('search-input-mobile');
  if (desktopInput && desktopInput.value !== query) desktopInput.value = query;
  if (mobileInput && mobileInput.value !== query) mobileInput.value = query;
}

// Category filter functionality
function filterByCategory(category) {
  const products = document.querySelectorAll('.product-card');
  let visibleCount = 0;
  
  products.forEach(product => {
    const isVisible = category === 'all' || product.classList.contains(category);
    
    if (isVisible) {
      product.style.display = 'block';
      setTimeout(() => {
        product.classList.add('visible');
      }, 100);
      visibleCount++;
    } else {
      product.style.display = 'none';
      product.classList.remove('visible');
    }
  });
  
  updateResultsCounter(visibleCount);
  
  // Sync category selects
  const desktopSelect = document.getElementById('category-filter-desktop');
  const mobileSelect = document.getElementById('category-filter-mobile');
  if (desktopSelect && desktopSelect.value !== category) desktopSelect.value = category;
  if (mobileSelect && mobileSelect.value !== category) mobileSelect.value = category;
}

// Combined filter functionality (search + category)
function applyFilters() {
  const searchTerm = document.getElementById('search-input-desktop')?.value.toLowerCase().trim() || 
                    document.getElementById('search-input-mobile')?.value.toLowerCase().trim() || '';
  const category = document.getElementById('category-filter-desktop')?.value || 
                  document.getElementById('category-filter-mobile')?.value || 'all';
  
  const products = document.querySelectorAll('.product-card');
  let visibleCount = 0;
  
  products.forEach(product => {
    const productName = product.querySelector('h3').textContent.toLowerCase();
    const productDescription = product.querySelector('p').textContent.toLowerCase();
    
    const matchesSearch = searchTerm === '' || productName.includes(searchTerm) || productDescription.includes(searchTerm);
    const matchesCategory = category === 'all' || product.classList.contains(category);
    
    if (matchesSearch && matchesCategory) {
      product.style.display = 'block';
      setTimeout(() => {
        product.classList.add('visible');
      }, 100);
      visibleCount++;
    } else {
      product.style.display = 'none';
      product.classList.remove('visible');
    }
  });
  
  updateResultsCounter(visibleCount);
}

// Clear all filters
function clearAllFilters() {
  // Clear search inputs
  const searchInputs = document.querySelectorAll('[id^="search-input"]');
  searchInputs.forEach(input => input.value = '');
  
  // Reset category selects
  const categorySelects = document.querySelectorAll('[id^="category-filter"]');
  categorySelects.forEach(select => select.value = 'all');
  
  // Show all products
  const products = document.querySelectorAll('.product-card');
  products.forEach(product => {
    product.style.display = 'block';
    setTimeout(() => {
      product.classList.add('visible');
    }, 100);
  });
  
  updateResultsCounter(products.length);
}

// Update results counter
function updateResultsCounter(visibleCount) {
  const totalCount = document.querySelectorAll('.product-card').length;
  const visibleCountElement = document.getElementById('visible-count');
  const totalCountElement = document.getElementById('total-count');
  
  if (visibleCountElement) visibleCountElement.textContent = visibleCount;
  if (totalCountElement) totalCountElement.textContent = totalCount;
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  // Add smooth scrolling to all navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        if (!mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      }
    });
  });

  // Intersection observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe sections for animations
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
  });

  // Add loading animation for images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    // Set initial opacity for smooth loading
    if (!img.complete) {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s ease';
    }
  });

  // Add keyboard navigation for gallery
  document.addEventListener('keydown', function(e) {
    const thumbnails = document.querySelectorAll('.gallery-thumbnail');
    const activeThumbnail = document.querySelector('.gallery-thumbnail.active');
    const currentIndex = Array.from(thumbnails).indexOf(activeThumbnail);
    
    if (e.key === 'ArrowLeft' && currentIndex > 0) {
      thumbnails[currentIndex - 1].click();
    } else if (e.key === 'ArrowRight' && currentIndex < thumbnails.length - 1) {
      thumbnails[currentIndex + 1].click();
    } else if (e.key === 'Escape') {
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    }
  });

  // Add touch/swipe support for mobile gallery
  let startX = 0;
  let endX = 0;
  
  const mainImageContainer = document.querySelector('.aspect-square');
  
  mainImageContainer.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
  });
  
  mainImageContainer.addEventListener('touchend', function(e) {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
      const thumbnails = document.querySelectorAll('.gallery-thumbnail');
      const activeThumbnail = document.querySelector('.gallery-thumbnail.active');
      const currentIndex = Array.from(thumbnails).indexOf(activeThumbnail);
      
      if (diff > 0 && currentIndex < thumbnails.length - 1) {
        // Swipe left - next image
        thumbnails[currentIndex + 1].click();
      } else if (diff < 0 && currentIndex > 0) {
        // Swipe right - previous image
        thumbnails[currentIndex - 1].click();
      }
    }
  }

  // Add scroll-based animations for related products
  const relatedProducts = document.querySelectorAll('.grid.sm\\:grid-cols-2 > div');
  relatedProducts.forEach((product, index) => {
    product.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(product);
  });

  // Add click tracking for analytics (placeholder)
  function trackProductInteraction(action, productName) {
    console.log(`Product ${action}: ${productName}`);
    // Add your analytics tracking code here
    // Example: gtag('event', action, { 'product_name': productName });
  }

  // Track WhatsApp enquiry clicks
  const whatsappButtons = document.querySelectorAll('[onclick*="sendWhatsAppEnquiry"]');
  whatsappButtons.forEach(button => {
    button.addEventListener('click', function() {
      trackProductInteraction('whatsapp_enquiry', productData.name);
    });
  });

  // Track image gallery interactions
  const thumbnails = document.querySelectorAll('.gallery-thumbnail');
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', function() {
      trackProductInteraction('image_view', `${productData.name} - Image ${index + 1}`);
    });
  });

  // Add video play tracking
  const video = document.querySelector('video');
  if (video) {
    video.addEventListener('play', function() {
      trackProductInteraction('video_play', productData.name);
    });
  }

  // Add breadcrumb functionality
  const breadcrumbLinks = document.querySelectorAll('.breadcrumb');
  breadcrumbLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        // Handle internal navigation if needed
      }
    });
  });

  // Add product zoom functionality (optional enhancement)
  const mainImage = document.getElementById('main-image');
  let isZoomed = false;
  
  mainImage.addEventListener('click', function() {
    if (!isZoomed) {
      this.style.transform = 'scale(1.5)';
      this.style.cursor = 'zoom-out';
      this.style.zIndex = '1000';
      isZoomed = true;
    } else {
      this.style.transform = 'scale(1)';
      this.style.cursor = 'zoom-in';
      this.style.zIndex = 'auto';
      isZoomed = false;
    }
  });

  // Add product sharing functionality (future enhancement)
  function shareProduct() {
    if (navigator.share) {
      navigator.share({
        title: productData.name,
        text: `Check out this beautiful ${productData.name} from Golden Hues`,
        url: window.location.href
      });
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Product link copied to clipboard!');
      });
    }
  }

  // Add wishlist functionality (placeholder for future)
  function toggleWishlist() {
    console.log('Wishlist toggled for:', productData.name);
    // Add wishlist functionality here
  }

  // Performance optimization: Lazy load related product images
  const relatedProductImages = document.querySelectorAll('.grid.sm\\:grid-cols-2 img');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });

  relatedProductImages.forEach(img => {
    if (img.dataset.src) {
      imageObserver.observe(img);
    }
  });

  // Enhanced filter functionality with animation
  window.filterProducts = function(category) {
    const products = document.querySelectorAll('.product-card');
    
    // Track filter usage
    trackFilterUsage(category);
    
    // First, fade out all products
    products.forEach(product => {
      product.classList.remove('visible');
    });
    
    // After fade out, show/hide products based on category
    setTimeout(() => {
      products.forEach(product => {
        if (category === 'all' || product.classList.contains(category)) {
          product.style.display = 'block';
          setTimeout(() => {
            product.classList.add('visible');
          }, 100);
        } else {
          product.style.display = 'none';
        }
      });
    }, 200);
  };
  
  // Initialize products data with DOM elements
  allProducts.forEach((product, index) => {
    const productElements = document.querySelectorAll('.product-card');
    if (productElements[index]) {
      product.element = productElements[index];
    }
  });
  
  // Add real-time search functionality
  const searchInputs = document.querySelectorAll('[id^="search-input"]');
  searchInputs.forEach(input => {
    input.addEventListener('input', function() {
      applyFilters();
    });
  });
  
  // Add category filter functionality
  const categorySelects = document.querySelectorAll('[id^="category-filter"]');
  categorySelects.forEach(select => {
    select.addEventListener('change', function() {
      applyFilters();
    });
  });
  
  // Initialize results counter
  updateResultsCounter(document.querySelectorAll('.product-card').length);
});