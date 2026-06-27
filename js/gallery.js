/* ============================================
   GIR KATHIYAWADI RESTAURANT - GALLERY JAVASCRIPT
   Gallery Lightbox and Filter Functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===============================
    // Gallery Lightbox
    // ===============================
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    let currentIndex = 0;
    let galleryImages = [];
    
    // Collect all gallery images
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const title = item.querySelector('.gallery-title');
        
        galleryImages.push({
            src: img.src,
            alt: img.alt,
            title: title ? title.textContent : img.alt
        });
        
        // Add click event to open lightbox
        item.addEventListener('click', function() {
            currentIndex = index;
            openLightbox(currentIndex);
        });
    });
    
    // Open lightbox
    function openLightbox(index) {
        if (galleryImages.length === 0) return;
        
        const imageData = galleryImages[index];
        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;
        lightboxTitle.textContent = imageData.title;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Enable scrolling
    }
    
    // Next image
    function nextImage() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        openLightbox(currentIndex);
    }
    
    // Previous image
    function prevImage() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(currentIndex);
    }
    
    // Event listeners for lightbox controls
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }
    
    // Close lightbox when clicking outside the image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
                closeLightbox();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    });
    
    // ===============================
    // Gallery Filter
    // ===============================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryGrid = document.getElementById('galleryGrid');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    // Add animation
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // ===============================
    // Gallery Preview Click (Home Page)
    // ===============================
    const previewGalleryItems = document.querySelectorAll('.gallery-preview .gallery-item');
    
    previewGalleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Navigate to gallery page
            window.location.href = 'gallery.html';
        });
    });
    
    // ===============================
    // Touch Swipe for Mobile Lightbox
    // ===============================
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (lightbox) {
        lightbox.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        lightbox.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                nextImage();
            } else {
                // Swipe right - previous image
                prevImage();
            }
        }
    }
    
    // ===============================
    // Gallery Image Loading
    // ===============================
    const galleryImagesAll = document.querySelectorAll('.gallery-item img');
    
    galleryImagesAll.forEach(img => {
        img.addEventListener('load', function() {
            this.parentElement.classList.add('loaded');
        });
        
        // Handle error
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/600x400?text=Image+Not+Found';
            this.alt = 'Image not available';
        });
    });
    
    // ===============================
    // Gallery Zoom on Hover
    // ===============================
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // ===============================
    // Gallery Lazy Loading
    // ===============================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        galleryImagesAll.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ===============================
    // Gallery Counter (if needed)
    // ===============================
    function updateGalleryCounter() {
        const visibleItems = document.querySelectorAll('.gallery-item[style="display: block"], .gallery-item:not([style*="display"])');
        const totalItems = galleryItems.length;
        
        // You can add a counter element if needed
        // console.log(`Showing ${visibleItems.length} of ${totalItems} images`);
    }
    
    // Update counter when filter changes
    filterBtns.forEach(btn => {
        btn.addEventListener('click', updateGalleryCounter);
    });
    
    // ===============================
    // Gallery Shuffle Animation
    // ===============================
    function shuffleGallery() {
        const items = Array.from(galleryItems);
        const shuffled = items.sort(() => Math.random() - 0.5);
        
        galleryGrid.innerHTML = '';
        shuffled.forEach(item => {
            galleryGrid.appendChild(item);
        });
    }
    
    // Uncomment to enable shuffle on page load
    // shuffleGallery();
    
    // ===============================
    // Gallery Download Feature (optional)
    // ===============================
    function downloadImage(src, filename) {
        const link = document.createElement('a');
        link.href = src;
        link.download = filename || 'image.jpg';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    // Add download button to lightbox (optional)
    // You can add a download button in HTML and use this function
});

// ===============================
// Gallery Utility Functions
// ===============================

// Get gallery images by category
function getImagesByCategory(category) {
    const items = document.querySelectorAll(`.gallery-item[data-category="${category}"]`);
    return Array.from(items).map(item => {
        const img = item.querySelector('img');
        return {
            src: img.src,
            alt: img.alt
        };
    });
}

// Get all gallery images
function getAllGalleryImages() {
    const items = document.querySelectorAll('.gallery-item');
    return Array.from(items).map(item => {
        const img = item.querySelector('img');
        return {
            src: img.src,
            alt: img.alt
        };
    });
}

// Preload images for better performance
function preloadImages(urls) {
    urls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}
