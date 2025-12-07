/**
 * Inkspire - Thế giới văn phòng phẩm
 * Main JavaScript file
 */

document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // CONSTANTS & CONFIGURATION
  // ========================================

  const CAROUSEL_CONFIG = {
    gap: 24,
    speed: 0.6
  };

  const ICON_PATHS = {
    cart: {
      default: 'assets/images/Icon-cart.svg',
      hover: 'assets/images/Icon-plus.svg'
    },
    link: {
      default: 'Link.svg',
      orange: 'Link-organe.svg',
      hover: 'Link-orange300.svg'
    }
  };

  // ========================================
  // SAMPLE DATA
  // ========================================

  const sampleProducts = [
    {
      name: '10 Bút lông dầu Hoshi Thiên Long PM-019/HS',
      image: 'assets/images/pm-09_hs_4_5412458be70f45a69020dc30599285df 1.png',
      originalPrice: '150.000',
      price: '90.000',
      discount: 40,
      category: 'sale'
    },
    {
      name: 'Bút gel Deli G08 0.5mm',
      image: 'assets/images/pm-09_hs_4_5412458be70f45a69020dc30599285df 2.png',
      price: '9.000',
      category: 'pen'
    },
    {
      name: 'Bút lông 6/12 màu dạng bấm Retractable Fiber Pens Classic Thiên Long Colokit',
      image: 'assets/images/pm-09_hs_4_5412458be70f45a69020dc30599285df 3.png',
      originalPrice: '83.000',
      price: '66.000',
      discount: 20,
      category: 'color'
    },
    {
      name: 'Bút kim kỹ thuật - Drawing Pen Thiên Long Colokit',
      image: 'assets/images/sp7.png',
      originalPrice: '17.000',
      price: '13.600',
      discount: 20,
      category: 'pen'
    },
    {
      name: 'Combo 20 Bút Bi Thiên Long TL-031',
      image: 'assets/images/sp3.png',
      originalPrice: '260.000',
      price: '208.000',
      discount: 20,
      category: 'pen'
    },
    {
      name: '20 Bút bi màu pastel PRO 027 Thiên Long TL-105',
      image: 'assets/images/sp8.png',
      originalPrice: '140.000',
      price: '112.000',
      discount: 20,
      category: 'pen'
    },
    {
      name: 'Bút bi Ballpoint Pen Candee Thiên Long TL-019',
      image: 'assets/images/sp6.png',
      originalPrice: '23.000',
      price: '18.400',
      discount: 20,
      category: 'pen'
    },
    {
      name: '20 Bút Bi Thiên Long TL-095',
      image: 'assets/images/sp5.png',
      originalPrice: '220.000',
      price: '176.000',
      discount: 20,
      category: 'pen'
    }
  ];

  const sampleArticles = [
    {
      description: 'Khám phá những cây bút chất lượng cao, phù hợp với học sinh từ tiểu học đến đại học.',
      image: 'assets/images/Banner-arc.png',
      date: '15/11/2024'
    },
    {
      description: 'Tầm quan trọng của giấy in chất lượng trong văn phòng phẩm trong văn phòng.',
      image: 'assets/images/BannerA1.png',
      date: '15/11/2024'
    },
    {
      description: 'Sắp xếp bàn làm việc gọn gàng với những vật dụng văn phòng tiện ích',
      image: 'assets/images/BannerA2.png',
      date: '15/11/2024'
    }
  ];

  // ========================================
  // HOVER EFFECTS
  // ========================================

  /**
   * Thêm hover effect cho nút giỏ hàng
   * Đổi icon từ cart sang plus khi hover
   */
  function addCartHoverEffect() {
    const cartButtons = document.querySelectorAll('.btn-cart');

    cartButtons.forEach(button => {
      const img = button.querySelector('img');
      if (!img) return;

      button.onmouseenter = () => {
        img.src = ICON_PATHS.cart.hover;
      };

      button.onmouseleave = () => {
        img.src = ICON_PATHS.cart.default;
      };
    });
  }

  /**
   * Thêm hover effect cho nút link trong article và best-seller
   * Đổi icon link sang màu orange khi hover
   */
  function addArticleButtonHoverEffect() {
    const articleButtons = document.querySelectorAll('.article-title button');
    const bestSellerButtons = document.querySelectorAll('.best-seller-title button');
    const allButtons = [...articleButtons, ...bestSellerButtons];

    allButtons.forEach(button => {
      const img = button.querySelector('img');
      if (!img) return;

      const originalSrc = img.src;
      let hoverSrc;

      if (originalSrc.includes(ICON_PATHS.link.orange)) {
        hoverSrc = originalSrc.replace(ICON_PATHS.link.orange, ICON_PATHS.link.hover);
      } else if (originalSrc.includes(ICON_PATHS.link.default)) {
        hoverSrc = originalSrc.replace(ICON_PATHS.link.default, ICON_PATHS.link.hover);
      } else {
        hoverSrc = originalSrc;
      }

      button.onmouseenter = () => {
        img.src = hoverSrc;
      };

      button.onmouseleave = () => {
        img.src = originalSrc;
      };
    });
  }

  // ========================================
  // CAROUSEL
  // ========================================

  /**
   * Khởi tạo carousel tự động cho section best-seller
   */
  function initBestSellerCarousel() {
    const grid = document.querySelector(".best-seller-content .product-grid");
    if (!grid) return;

    const cards = Array.from(grid.children);
    if (cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth + CAROUSEL_CONFIG.gap;
    const loopPoint = cards.length * cardWidth;

    // Clone cards để tạo hiệu ứng vòng lặp
    cards.forEach(card => {
      grid.appendChild(card.cloneNode(true));
    });

    let position = 0;

    function slide() {
      position = (position - CAROUSEL_CONFIG.speed) % loopPoint;
      grid.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(slide);
    }

    slide();
  }

  // ========================================
  // PRODUCT RENDERING
  // ========================================

  /**
   * Render danh sách sản phẩm vào grid
   * @param {Array} products - Mảng các object sản phẩm
   */
  function renderNewProducts(products) {
    const productGrid = document.querySelector('.new-product .product-grid');
    if (!productGrid) return;

    productGrid.innerHTML = '';

    products.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.setAttribute('data-category', product.category || 'all');

      productCard.innerHTML = `
        <img src="${product.image}" class="product-image" alt="${product.name}" />
        <div class="product-info">
          <h5 class="product-name">${product.name}</h5>
          <div class="product-price">
            ${product.originalPrice ? `
              <div class="price-old">
                <p class="price-original body-2">${product.originalPrice}đ</p>
                <p class="price-percent body-2">-${product.discount}%</p>
              </div>
            ` : ''}
            <h4 class="price">${product.price}đ</h4>
          </div>
          <div class="product-buttons">
            <button class="btn-buy">XEM THÊM</button>
            <button class="btn-cart">
              <img src="${ICON_PATHS.cart.default}" alt="Cart" />
            </button>
          </div>
        </div>
      `;

      productGrid.appendChild(productCard);
    });

    // Thêm hover effect sau khi render
    addCartHoverEffect();
  }

  /**
   * Khởi tạo category filter cho sản phẩm
   */
  function initCategoryFilter() {
    const categoryButtons = document.querySelectorAll('.category-list span');

    categoryButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class từ tất cả buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class cho button được click
        button.classList.add('active');

        // Lấy filter value
        const filter = button.getAttribute('data-filter');
        const productCards = document.querySelectorAll('.new-product .product-card');

        // Lọc và hiển thị sản phẩm
        productCards.forEach(card => {
          const category = card.getAttribute('data-category');
          const shouldShow = filter === 'sale' || category === filter;
          card.style.display = shouldShow ? 'flex' : 'none';
        });
      });
    });
  }

  // ========================================
  // ARTICLE RENDERING
  // ========================================

  /**
   * Render danh sách bài viết vào grid
   * @param {Array} articles - Mảng các object bài viết
   */
  function renderArticles(articles) {
    const articleGrid = document.querySelector('.article-grid');
    if (!articleGrid) return;

    articleGrid.innerHTML = '';

    articles.forEach(article => {
      const articleCard = document.createElement('div');
      articleCard.className = 'article-card';

      articleCard.innerHTML = `
        <img src="${article.image}" class="article-image" alt="Article" />
        <div class="article-info">
          <p class="article-date">${article.date}</p>
          <h5 class="article-description">${article.description}</h5>
        </div>
      `;

      articleGrid.appendChild(articleCard);
    });
  }

  // ========================================
  // INITIALIZATION
  // ========================================

  /**
   * Khởi tạo tất cả chức năng khi trang load
   */
  function init() {
    // Hover effects
    addCartHoverEffect();
    addArticleButtonHoverEffect();

    // Carousel
    initBestSellerCarousel();

    // Products
    renderNewProducts(sampleProducts);
    initCategoryFilter();

    // Articles
    renderArticles(sampleArticles);
  }

  // Chạy initialization
  init();
});