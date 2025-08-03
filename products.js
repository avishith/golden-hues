// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenu.classList.toggle('hidden');
}

// WhatsApp integration
function openWhatsApp(message) {
  const phoneNumber = '919778146251'; // Your provided WhatsApp number
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
}

// Product filtering functionality
function filterProducts(category) {
  const products = document.querySelectorAll('.product-card');
  const tabs = document.querySelectorAll('.filter-tab');
  
  // Remove active class from all tabs
  tabs.forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Add active class to clicked tab
  document.getElementById(`${category}-tab`).classList.add('active');
  
  // Filter products
  products.forEach(product => {
    if (category === 'all') {
      product.style.display = 'block';
      // Trigger fade-in animation
      setTimeout(() => {
        product.classList.add('visible');
      }, 100);
    } else {
      if (product.classList.contains(category)) {
        product.style.display = 'block';
        setTimeout(() => {
          product.classList.add('visible');
        }, 100);
      } else {
        product.style.display = 'none';
        product.classList.remove('visible');
      }
    }
  });
}

// View product details (placeholder function)
function viewProduct(productId) {
  // For now, open WhatsApp with product inquiry
  const productName = productId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const message = `Hello! I'm interested in the ${productName}. Could you provide more details about this item including pricing and availability?`;
  openWhatsApp(message);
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

  // Observe product cards for animations
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach((card, index) => {
    // Add staggered delay for animation
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
  });

  // Add loading animation for images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    // Set initial opacity
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
  });

  // Add hover effects for product cards
  const productCards2 = document.querySelectorAll('.product-card');
  productCards2.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
      this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    });
  });

  // Add search functionality (future enhancement)
  function searchProducts(query) {
    const products = document.querySelectorAll('.product-card');
    const searchTerm = query.toLowerCase();
    
    products.forEach(product => {
      const productName = product.querySelector('h3').textContent.toLowerCase();
      const productDescription = product.querySelector('p').textContent.toLowerCase();
      
      if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  }

  // Add keyboard navigation support
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu');
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    }
  });

  // Add click tracking for analytics (placeholder)
  function trackProductView(productId) {
    console.log(`Product viewed: ${productId}`);
    // Add your analytics tracking code here
  }

  // Add filter tracking
  function trackFilterUsage(category) {
    console.log(`Filter used: ${category}`);
    // Add your analytics tracking code here
  }

  // Enhanced filter functionality with animation
  window.filterProducts = function(category) {
    const products = document.querySelectorAll('.product-card');
    const tabs = document.querySelectorAll('.filter-tab');
    
    // Track filter usage
    trackFilterUsage(category);
    
    // Remove active class from all tabs
    tabs.forEach(tab => {
      tab.classList.remove('active');
    });
    
    // Add active class to clicked tab
    document.getElementById(`${category}-tab`).classList.add('active');
    
    // First, fade out all products
    products.forEach(product => {
      product.classList.remove('visible');
    });
    
    // After a short delay, show/hide products and fade in visible ones
    setTimeout(() => {
      products.forEach((product, index) => {
        if (category === 'all') {
          product.style.display = 'block';
          setTimeout(() => {
            product.classList.add('visible');
          }, index * 50); // Staggered animation
        } else {
          if (product.classList.contains(category)) {
            product.style.display = 'block';
            setTimeout(() => {
              product.classList.add('visible');
            }, index * 50);
          } else {
            product.style.display = 'none';
          }
        }
      });
    }, 200);
  };
});