        // Navigation mobile
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-links');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Scroll effect
        const header = document.querySelector('.nomad-header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }

        // Scroll down function
        window.scrollToContent = function() {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        }

        // Video fallback
        var heroVideo = document.querySelector('.hero-video');
        if(heroVideo) {
          heroVideo.addEventListener('error', function() {
              this.style.display = 'none';
              var overlay = document.querySelector('.hero-overlay');
              if(overlay) overlay.style.background = 'linear-gradient(to bottom, var(--indigo) 0%, var(--bogolan) 100%)';
          });
        }
        //destination
        const items = document.querySelectorAll('.destination-item');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2
});

items.forEach(item => observer.observe(item));
// Btn expoqqant
const vendorCta = document.querySelector('.vendor-cta');
const vendorForm = document.querySelector('.vendor-form');
if (vendorCta && vendorForm) {
    vendorCta.addEventListener('click', function(e) {
        e.stopPropagation();
        vendorForm.style.opacity = vendorForm.style.opacity === '1' ? '0' : '1';
        vendorForm.style.visibility = vendorForm.style.visibility === 'visible' ? 'hidden' : 'visible';
    });
    // Fermer le formulaire en cliquant ailleurs
    document.addEventListener('click', function() {
        vendorForm.style.opacity = '0';
        vendorForm.style.visibility = 'hidden';
    });
    // Empêcher la fermeture quand on clique sur le formulaire
    vendorForm.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}
    
    const artistes = document.querySelectorAll('.artiste-bloc');
    // Debut artiste

// Script pour la section Artistes
document.addEventListener('DOMContentLoaded', function() {
    // Filtrage des artistes
    const countryFilter = document.getElementById('country-filter');
    const artFilter = document.getElementById('art-filter');
    const searchInput = document.getElementById('artist-search');
    // const artistsContainer = document.getElementById('artistsContainer');
    
    function filterArtists() {
        const countryValue = countryFilter.value;
        const artValue = artFilter.value;
        const searchValue = searchInput.value.toLowerCase();
        
        document.querySelectorAll('.artist-card').forEach(card => {
            const countryMatch = countryValue === 'all' || card.dataset.country === countryValue;
            const artMatch = artValue === 'all' || card.dataset.art === artValue;
            const nameMatch = card.querySelector('h3').textContent.toLowerCase().includes(searchValue);
            
            if (countryMatch && artMatch && nameMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    countryFilter.addEventListener('change', filterArtists);
    artFilter.addEventListener('change', filterArtists);
    searchInput.addEventListener('input', filterArtists);
    
    // Animation des cartes
    const artistCards = document.querySelectorAll('.artist-card');
    
    artistCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
    
    // Gestion des clics
    document.querySelectorAll('.artist-cta').forEach(button => {
        button.addEventListener('click', function() {
            const artistId = this.dataset.artistId;
            const artist = artistsData.find(a => a.id === artistId);
            if (!artist) return;
            document.getElementById('artist-modal-body').innerHTML = `
              <div style="text-align:center;">
                <img src="${artist.img}" alt="${artist.name}" style="width:120px;border-radius:50%;margin-bottom:1rem;">
                <h2>${artist.name}</h2>
                <p><strong>Pays :</strong> ${artist.country}</p>
                <p><strong>Discipline :</strong> ${artist.art}</p>
                <p><strong>Spécialité :</strong> ${artist.specialty}</p>
                <p style="margin-top:1rem;">${artist.bio}</p>
              </div>
            `;
            document.getElementById('artist-modal').style.display = 'flex';
        });
    });
});
// Fin artiste
// Animation apparition timeline expériences unique
function revealTimelineItems() {
  const items = document.querySelectorAll('.timeline-item');
  const trigger = window.innerHeight * 0.85;
  items.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < trigger) {
      item.classList.add('visible');
    }
  });
}
document.addEventListener('DOMContentLoaded', () => {
  revealTimelineItems();
  window.addEventListener('scroll', revealTimelineItems);
});
// Animation optimisée pour la section Expériences
document.addEventListener('DOMContentLoaded', function() {
    // Animation des éléments d'expérience au scroll
    const experienceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animation des motifs africains
                animateAfricanMotifs(entry.target);
            }
        });
    }, { 
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    document.querySelectorAll('.experience-item').forEach(item => {
        experienceObserver.observe(item);
    });

    // Animation des boutons d'expérience
    document.querySelectorAll('.experience-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Effet de ripple
            createRippleEffect(this, e);
            
            // Récupérer le titre de l'expérience
            const experienceTitle = this.closest('.experience-details').querySelector('h3').textContent;
            
            // Notification stylisée
            showAfricanNotification(`🎨 ${experienceTitle}`, 'Découvrez cette expérience unique!', 'success');
            
            // Animation du bouton
            this.classList.add('clicked');
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 300);
        });
    });

    // Animation du CTA principal
    const ctaExperience = document.querySelector('.cta-experience');
    if (ctaExperience) {
        ctaExperience.addEventListener('click', function(e) {
            e.preventDefault();
            
            createRippleEffect(this, e);
            
            showAfricanNotification('🌍 Aventure Africaine', 'Préparez-vous pour une expérience inoubliable!', 'info');
            
            // Scroll vers la section de réservation
            setTimeout(() => {
                const bookingSection = document.querySelector('#booking');
                if (bookingSection) {
                    bookingSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 800);
        });
    }

    // Animation au survol des cartes
    document.querySelectorAll('.experience-content').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.2)';
            
            // Animation des motifs
            const motifs = this.querySelectorAll('.african-motif');
            motifs.forEach(motif => {
                motif.style.opacity = '0.4';
                motif.style.transform = 'rotate(5deg)';
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.15)';
            
            // Réinitialiser les motifs
            const motifs = this.querySelectorAll('.african-motif');
            motifs.forEach(motif => {
                motif.style.opacity = '0.2';
                motif.style.transform = 'rotate(0)';
            });
        });
    });

    // Animation des motifs africains
    function animateAfricanMotifs(targetElement) {
        const motifs = targetElement.querySelectorAll('.african-motif');
        motifs.forEach((motif, index) => {
            motif.style.transition = 'all 0.8s ease ' + (index * 0.2) + 's';
            motif.style.opacity = '0.2';
            motif.style.transform = 'scale(1.1)';
            
            setTimeout(() => {
                motif.style.transform = 'scale(1)';
            }, 1000 + index * 200);
        });
    }

    // Effet de ripple
    function createRippleEffect(button, event) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size/2;
        const y = event.clientY - rect.top - size/2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    // Notification africaine stylisée
    function showAfricanNotification(title, message, type) {
        const notification = document.createElement('div');
        notification.className = `african-notification notification-${type}`;
        
        const icon = type === 'success' ? '🎨' : type === 'error' ? '❗' : '🌍';
        
        notification.innerHTML = `
            <div class="notification-icon">${icon}</div>
            <div class="notification-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
            <div class="african-border"></div>
        `;
        
        document.body.appendChild(notification);
        
        // Animation d'entrée
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 100);
        
        // Fermer la notification
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto-fermeture
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                notification.style.opacity = '0';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Ajouter les styles pour les notifications
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        .african-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: var(--terre-fonce);
            padding: 1.2rem;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            display: flex;
            align-items: center;
            gap: 1rem;
            max-width: 400px;
            overflow: hidden;
        }
        
        .notification-success {
            border-left: 5px solid var(--or);
        }
        
        .notification-error {
            border-left: 5px solid var(--rouge-bogolan);
        }
        
        .notification-info {
            border-left: 5px solid var(--indigo);
        }
        
        .notification-icon {
            font-size: 1.8rem;
            flex-shrink: 0;
        }
        
        .notification-content h4 {
            margin: 0 0 0.3rem;
            font-size: 1.1rem;
            color: var(--indigo);
        }
        
        .notification-content p {
            margin: 0;
            font-size: 0.95rem;
            color: var(--terre);
            opacity: 0.9;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            color: var(--terre);
            opacity: 0.7;
            transition: opacity 0.2s;
            margin-left: 0.5rem;
        }
        
        .notification-close:hover {
            opacity: 1;
        }
        
        .african-border {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(to right, var(--or), var(--rouge-bogolan), var(--indigo));
        }
        
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(notificationStyles);

    // Effet de parallaxe pour les éléments décoratifs
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const decoElements = document.querySelectorAll('.deco-element');
        
        decoElements.forEach((el, index) => {
            const speed = 0.1 + (index * 0.05);
            el.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.1}deg)`;
        });
    });

    // Préchargement des images
    function preloadImages() {
        const images = [
            'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=600&fit=crop'
        ];
        
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Démarrer le préchargement
    preloadImages();
});
// Fin script.js
// Animation pour la section Éthique
document.addEventListener('DOMContentLoaded', function() {
    // Animation des cartes de valeurs
    const valeurObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animation de l'icône
                const icon = entry.target.querySelector('.valeur-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        icon.style.transform = 'scale(1)';
                    }, 600);
                }
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.valeur-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        valeurObserver.observe(card);
    });

    // Animation de la charte éthique
    const charteObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animation des points de la charte
                const items = entry.target.querySelectorAll('.charte-item');
                items.forEach((item, index) => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateX(-20px)';
                    item.style.transition = `opacity 0.4s ease ${index * 0.2}s, transform 0.4s ease ${index * 0.2}s`;
                    
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, 100);
                });
            }
        });
    }, { threshold: 0.3 });

    const charte = document.querySelector('.charte-ethique');
    if (charte) {
        charte.style.opacity = '0';
        charte.style.transform = 'translateY(40px)';
        charte.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        charteObserver.observe(charte);
    }

    // Effet de parallaxe sur les éléments décoratifs
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const deco1 = document.querySelector('.deco-1');
        const deco2 = document.querySelector('.deco-2');
        
        if (deco1) deco1.style.transform = `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.05}deg)`;
        if (deco2) deco2.style.transform = `translateY(${scrollY * 0.15}px) rotate(${-scrollY * 0.05}deg)`;
    });

    // Animation du bouton de téléchargement
    const btnCharte = document.querySelector('.btn-charte');
    if (btnCharte) {
        btnCharte.addEventListener('mouseenter', function() {
            this.querySelector('svg').style.transform = 'translateY(3px)';
        });
        
        btnCharte.addEventListener('mouseleave', function() {
            this.querySelector('svg').style.transform = 'translateY(0)';
        });
    }
});
// Fin script.js
// Animation du footer
document.addEventListener('DOMContentLoaded', function() {
    // Bouton retour en haut
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Animation des éléments au scroll
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.footer-col').forEach(col => {
        col.style.opacity = '0';
        col.style.transform = 'translateY(20px)';
        col.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        footerObserver.observe(col);
    });

    // Animation du formulaire
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.backgroundColor = '#4CAF50';
            setTimeout(() => {
                btn.innerHTML = '<span>S\'abonner</span><i class="fas fa-paper-plane"></i>';
                btn.style.backgroundColor = '';
            }, 2000);
        });
    }

    // Effet de vague dynamique
    const wave = document.querySelector('.footer-wave path:last-child');
    let wavePosition = 0;
    function animateWave() {
        wavePosition += 0.5;
        if (wave) {
            wave.setAttribute('transform', `translate(${wavePosition}, 0)`);
            if (wavePosition > 1200) {
                wavePosition = -1200;
            }
            requestAnimationFrame(animateWave);
        }
    }
    if (wave) animateWave();
});

class ScrollAnimator {
  constructor(selector, options = {}) {
    this.observer = new IntersectionObserver(this.handleIntersect.bind(this), {
      threshold: 0.1,
      ...options
    });
    this.elements = document.querySelectorAll(selector);
    this.init();
  }
  init() {
    this.elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s, transform 0.6s';
      this.observer.observe(el);
    });
  }
  handleIntersect(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        this.observer.unobserve(entry.target);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ScrollAnimator('.destination-item');
  new ScrollAnimator('.experience-item', { threshold: 0.2 });
  // Centraliser les autres listeners ici...
  // Gestion ARIA live
  let liveRegion = document.getElementById('aria-live-region');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'aria-live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.style.position = 'absolute';
    liveRegion.style.left = '-9999px';
    document.body.appendChild(liveRegion);
  }
  function showAfricanNotification(title, message, type) {
    // ... notification visuelle ...
    liveRegion.textContent = `${title} : ${message}`;
  }
  // Optimisation de l'animation de vague
  function animateWave() {
    if (!wave) return;
    wavePosition += 0.5;
    wave.setAttribute('transform', `translate(${wavePosition}, 0)`);
    if (wavePosition > 1200) wavePosition = -1200;
    if (document.body.contains(wave)) {
      requestAnimationFrame(animateWave);
    }
  }
});

// --- Pagination dynamique artistes ---
const artistsData = [
  {
    id: 'aissata-diallo',
    name: 'Aïssata Diallo',
    country: 'Sénégal',
    countryCode: 'senegal',
    art: 'Textile',
    artCode: 'textile',
    specialty: 'Teinture Bogolan',
    bio: "Aïssata perpétue l'art du bogolan avec des techniques ancestrales et une touche contemporaine. Elle anime des ateliers pour transmettre son savoir-faire.",
    img: 'images/pexels-leon-aschemann-734730704-20901476.jpg',
    icon: 'fa-palette',
  },
  {
    id: 'mamadou-keita',
    name: 'Mamadou Keita',
    country: 'Mali',
    countryCode: 'mali',
    art: 'Sculpture',
    artCode: 'sculpture',
    specialty: 'Sculpture sur bois',
    bio: "Mamadou façonne le bois depuis l'enfance. Ses œuvres sont exposées à Bamako et il partage sa passion lors de stages immersifs.",
    img: 'images/pexels-ali-eren-akkaya-2152776537-32469847.jpg',
    icon: 'fa-tree',
  },
  {
    id: 'fatoumata-kone',
    name: 'Fatoumata Koné',
    country: 'Côte d\'Ivoire',
    countryCode: 'cote-ivoire',
    art: 'Musique',
    artCode: 'musique',
    specialty: 'Percussions traditionnelles',
    bio: "Fatoumata est une référence des percussions ivoiriennes. Elle se produit sur scène et initie petits et grands à la musique africaine.",
    img: 'images/pexels-spencer-4356144.jpg',
    icon: 'fa-drum',
  },
  {
    id: 'samba-ndiaye',
    name: 'Samba Ndiaye',
    country: 'Sénégal',
    countryCode: 'senegal',
    art: 'Peinture',
    artCode: 'peinture',
    specialty: 'Peinture contemporaine',
    bio: "Samba explore les couleurs de Dakar à travers des œuvres vibrantes et engagées. Il expose régulièrement en Afrique de l'Ouest.",
    img: 'images/pexels-adventistasia-25662334.jpg',
    icon: 'fa-paint-brush',
  },
  {
    id: 'awa-traore',
    name: 'Awa Traoré',
    country: 'Mali',
    countryCode: 'mali',
    art: 'Musique',
    artCode: 'musique',
    specialty: 'Chant traditionnel',
    bio: "Awa fait vibrer les scènes maliennes avec sa voix puissante et ses chants inspirés des traditions mandingues.",
    img: 'images/pexels-taryn-elliott-4840208.jpg',
    icon: 'fa-music',
  },
  {
    id: 'koffi-kouame',
    name: 'Koffi Kouamé',
    country: 'Côte d\'Ivoire',
    countryCode: 'cote-ivoire',
    art: 'Textile',
    artCode: 'textile',
    specialty: 'Tissage & Batik',
    bio: "Koffi revisite les motifs traditionnels ivoiriens dans des créations textiles modernes et colorées.",
    img: 'images/pexels-efrem-efre-2786187-28284658.jpg',
    icon: 'fa-tshirt',
  },
  {
    id: 'fatou-sarr',
    name: 'Fatou Sarr',
    country: 'Sénégal',
    countryCode: 'senegal',
    art: 'Sculpture',
    artCode: 'sculpture',
    specialty: 'Sculpture métal',
    bio: "Fatou transforme la ferraille en œuvres d'art engagées, exposées dans de nombreux festivals africains.",
    img: 'images/pexels-md-photography-2150970498-32565735.jpg',
    icon: 'fa-tree',
  },
  {
    id: 'issa-diabate',
    name: 'Issa Diabaté',
    country: 'Mali',
    countryCode: 'mali',
    art: 'Peinture',
    artCode: 'peinture',
    specialty: 'Peinture sur toile',
    bio: "Issa mêle abstraction et motifs traditionnels pour créer des œuvres uniques, exposées à Bamako et Paris.",
    img: 'images/pexels-muhammad-shehu-1718177362-31233606.jpg',
    icon: 'fa-paint-brush',
  },
  {
    id: 'yao-kouassi',
    name: 'Yao Kouassi',
    country: 'Côte d\'Ivoire',
    countryCode: 'cote-ivoire',
    art: 'Sculpture',
    artCode: 'sculpture',
    specialty: 'Sculpture sur bois',
    bio: "Yao perpétue l'art du bois ivoirien, entre tradition et innovation, et forme de jeunes apprentis.",
    img: 'images/pexels-badun-17630326.jpg',
    icon: 'fa-tree',
  },
];

const ARTISTS_PER_PAGE = 3;
let currentArtistPage = 1;

function renderArtists(page = 1) {
  const container = document.getElementById('artistsContainer');
  container.innerHTML = '';
  const start = (page - 1) * ARTISTS_PER_PAGE;
  const end = start + ARTISTS_PER_PAGE;
  const artistsToShow = artistsData.slice(start, end);
  artistsToShow.forEach(artist => {
    const card = document.createElement('div');
    card.className = 'artist-card';
    // ...
    const imageDiv = document.createElement('div');
    imageDiv.className = 'artist-image';
    const img = document.createElement('img');
    img.src = artist.img;
    img.alt = artist.name;
    imageDiv.appendChild(img);
    // Badge discipline
    const badge = document.createElement('span');
    badge.className = 'artist-badge ' + artist.artCode;
    badge.textContent = artist.art;
    imageDiv.appendChild(badge);
    card.appendChild(imageDiv);
    // Info
    const info = document.createElement('div');
    info.className = 'artist-info';
    // Titre + drapeau pays
    const h3 = document.createElement('h3');
    h3.textContent = artist.name;
    // Pays avec drapeau
    const location = document.createElement('div');
    location.className = 'artist-location';
    const flag = document.createElement('img');
    flag.className = 'country-flag';
    flag.alt = artist.country;
    // Drapeaux selon countryCode
    if(artist.countryCode === 'senegal') flag.src = 'https://flagcdn.com/w20/sn.png';
    else if(artist.countryCode === 'mali') flag.src = 'https://flagcdn.com/w20/ml.png';
    else if(artist.countryCode === 'cote-ivoire') flag.src = 'https://flagcdn.com/w20/ci.png';
    else flag.src = '';
    location.appendChild(flag);
    location.appendChild(document.createTextNode(artist.country));
    info.appendChild(location);
    // ...
    h3.appendChild(document.createTextNode(' '));
    info.appendChild(h3);
    // ...
    card.appendChild(info);
    // ...
    // Animation apparition au scroll
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    observer.observe(card);
    container.appendChild(card);
  });
}

function renderArtistPagination() {
  const pagination = document.querySelector('.pagination');
  if (!pagination) return;
  pagination.innerHTML = '';
  const totalPages = Math.ceil(artistsData.length / ARTISTS_PER_PAGE);
  // Previous
  const prevBtn = document.createElement('button');
  prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prevBtn.disabled = currentArtistPage === 1;
  prevBtn.onclick = () => { if (currentArtistPage > 1) { currentArtistPage--; updateArtists(); } };
  pagination.appendChild(prevBtn);
  // Pages
  for (let i = 1; i <= totalPages; i++) {
    const span = document.createElement('span');
    span.textContent = i;
    if (i === currentArtistPage) span.classList.add('active');
    span.onclick = () => { currentArtistPage = i; updateArtists(); };
    pagination.appendChild(span);
  }
  // Next
  const nextBtn = document.createElement('button');
  nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
  nextBtn.disabled = currentArtistPage === totalPages;
  nextBtn.onclick = () => { if (currentArtistPage < totalPages) { currentArtistPage++; updateArtists(); } };
  pagination.appendChild(nextBtn);
}

function updateArtists() {
  renderArtists(currentArtistPage);
  renderArtistPagination();
}

document.addEventListener('DOMContentLoaded', () => {
  updateArtists();
});
// --- Fin pagination dynamique artistes ---

// --- Dropdown custom artistes ---
function setupCustomDropdown(dropdownId, onChange) {
  const dropdown = document.getElementById(dropdownId);
  if (!dropdown) return;
  const selected = dropdown.querySelector('.dropdown-selected');
  const options = dropdown.querySelectorAll('.dropdown-option');

  // Ouvre/ferme le dropdown
  selected.addEventListener('click', function(e) {
    e.stopPropagation();
    document.querySelectorAll('.custom-dropdown.open').forEach(d => { if (d !== dropdown) d.classList.remove('open'); });
    dropdown.classList.toggle('open');
  });

  // Sélection d'une option
  options.forEach(option => {
    option.addEventListener('click', function(e) {
      e.stopPropagation();
      selected.textContent = this.textContent;
      selected.dataset.value = this.dataset.value;
      options.forEach(opt => opt.classList.remove('active'));
      this.classList.add('active');
      dropdown.classList.remove('open');
      if (onChange) onChange(this.dataset.value);
    });
  });

  // Ferme le dropdown si clic ailleurs
  document.addEventListener('click', function() {
    dropdown.classList.remove('open');
  });
}

// Synchronisation avec le filtrage artistes
let filterCountry = 'all';
let filterArt = 'all';
let filterSearch = '';

function filterArtistsDynamic() {
  const container = document.getElementById('artistsContainer');
  container.innerHTML = '';
  let filtered = artistsData.filter(artist => {
    const countryMatch = filterCountry === 'all' || artist.countryCode === filterCountry;
    const artMatch = filterArt === 'all' || artist.artCode === filterArt;
    const nameMatch = artist.name.toLowerCase().includes(filterSearch.toLowerCase());
    return countryMatch && artMatch && nameMatch;
  });
  // Pagination dynamique sur le résultat filtré
  const totalPages = Math.ceil(filtered.length / ARTISTS_PER_PAGE) || 1;
  if (currentArtistPage > totalPages) currentArtistPage = totalPages;
  const start = (currentArtistPage - 1) * ARTISTS_PER_PAGE;
  const end = start + ARTISTS_PER_PAGE;
  filtered.slice(start, end).forEach(artist => {
    container.innerHTML += `
      <div class="artist-card" data-country="${artist.countryCode}" data-art="${artist.artCode}">
        <div class="artist-image artist-image-round">
          <img src="${artist.img}" alt="${artist.name}">
        </div>
        <div class="artist-info">
          <h3>${artist.name}</h3>
          <div class="artist-badges">
            <span class="artist-badge artist-badge-country"><i class="fas fa-flag"></i> ${artist.country}</span>
            <span class="artist-badge artist-badge-art"><i class="fas ${artist.icon}"></i> ${artist.art}</span>
          </div>
          <p class="artist-specialty">${artist.specialty}</p>
          <p class="artist-bio">${artist.bio}</p>
          <button class="artist-cta" data-artist-id="${artist.id}">Voir l'artiste</button>
        </div>
      </div>
    `;
  });
  renderArtistPaginationDynamic(filtered.length);
}

function renderArtistPaginationDynamic(filteredLength) {
  const pagination = document.querySelector('.pagination');
  if (!pagination) return;
  pagination.innerHTML = '';
  const totalPages = Math.ceil(filteredLength / ARTISTS_PER_PAGE) || 1;
  // Previous
  const prevBtn = document.createElement('button');
  prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
  prevBtn.disabled = currentArtistPage === 1;
  prevBtn.onclick = () => { if (currentArtistPage > 1) { currentArtistPage--; filterArtistsDynamic(); } };
  pagination.appendChild(prevBtn);
  // Pages
  for (let i = 1; i <= totalPages; i++) {
    const span = document.createElement('span');
    span.textContent = i;
    if (i === currentArtistPage) span.classList.add('active');
    span.onclick = () => { currentArtistPage = i; filterArtistsDynamic(); };
    pagination.appendChild(span);
  }
  // Next
  const nextBtn = document.createElement('button');
  nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
  nextBtn.disabled = currentArtistPage === totalPages;
  nextBtn.onclick = () => { if (currentArtistPage < totalPages) { currentArtistPage++; filterArtistsDynamic(); } };
  pagination.appendChild(nextBtn);
}

document.addEventListener('DOMContentLoaded', () => {
  setupCustomDropdown('country-dropdown', value => { filterCountry = value; currentArtistPage = 1; filterArtistsDynamic(); });
  setupCustomDropdown('art-dropdown', value => { filterArt = value; currentArtistPage = 1; filterArtistsDynamic(); });
  const searchInput = document.getElementById('artist-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      filterSearch = e.target.value;
      currentArtistPage = 1;
      filterArtistsDynamic();
    });
  }
  filterArtistsDynamic();
});
// --- Fin dropdown custom artistes ---

// Dictionnaire de traductions multilingues pour tout le site
const translations = {
  fr: {
    // Header
    navDestinations: "Destinations",
    navArtistes: "Artistes",
    navExperiences: "Expériences",
    navEthique: "Notre Éthique",
    headerReserver: "Réserver",
    // Hero
    heroTitle: "L'Art Africain se Vit, pas se Regarde",
    heroSubtitle: "Plongez dans une expérience unique de rencontres artistiques à travers l'Afrique de l'Ouest",
    // À propos
    aboutTitle: "À propos de Nomad'Art Afreek",
    aboutP1: "Nomad'Art Afreek est bien plus qu'une plateforme de voyage. C'est une passerelle vers l'âme culturelle de l'Afrique de l'Ouest. Chaque destination, chaque artiste, chaque expérience que nous proposons est pensée pour éveiller vos sens et nourrir votre esprit.",
    aboutP2: "Notre mission ? Tisser des liens humains à travers l'art, la tradition et l'innovation. Rejoignez une communauté d'explorateurs curieux, de passionnés d'art et de créateurs de sens.",
    aboutExplore: "Explorer les expériences",
    // Destinations
    destTitle: "Nos Destinations",
    destSubtitle: "Un voyage à travers l'Afrique de l'Ouest",
    dest1Title: "Dakar, Sénégal",
    dest1Desc: "Découvrez l'art contemporain sénégalais...",
    dest1Date: "Mars 2024",
    dest2Title: "Bamako, Mali",
    dest2Desc: "Immersion dans la sculpture traditionnelle...",
    dest2Date: "Juin 2024",
    dest3Title: "Abidjan, Côte d'Ivoire",
    dest3Desc: "Exploration de la musique traditionnelle...",
    dest3Date: "Septembre 2024",
    // Artistes
    artTitle: "Rencontrez Nos Artisans d'Exception",
    artSubtitle: "Découvrez les talents qui font vibrer l'âme de l'Afrique de l'Ouest",
    labelCountryText: "Pays :",
    countryAll: "Tous",
    countrySenegal: "Sénégal",
    countryMali: "Mali",
    countryCoteIvoire: "Côte d'Ivoire",
    labelArtText: "Discipline :",
    artAll: "Toutes",
    artTextile: "Textile",
    artSculpture: "Sculpture",
    artMusique: "Musique",
    artPeinture: "Peinture",
    artistSearch: "Rechercher un artiste...",
    artistSearchBtn: "",
    promoTitle: "Vous êtes artiste ?",
    promoDesc: "Rejoignez notre réseau et augmentez votre visibilité internationale",
    promoCta: "Postuler maintenant",
    // Expériences
    experiencesTitle: "Expériences Immersives",
    experiencesSubtitle: "Vivez l'art africain comme jamais auparavant",
    exp1Title: "Atelier Créatif",
    exp1Desc: "Plongez dans la création artistique avec des maîtres artisans locaux. Peinture, sculpture, tissage... une immersion authentique !",
    exp1Btn: "Découvrir",
    exp2Title: "Concert Intime",
    exp2Desc: "Vibrez au rythme des musiques ancestrales lors de concerts privés avec des griots et percussionnistes d'Afrique de l'Ouest.",
    exp2Btn: "Découvrir",
    exp3Title: "Gastronomie Locale",
    exp3Desc: "Goûtez aux saveurs authentiques de chaque région. Marchés colorés, cuisines familiales, secrets culinaires transmis de génération en génération.",
    exp3Btn: "Découvrir",
    // Éthique
    ethiqueTitle: "Notre Éthique",
    ethiqueSubtitle: "Voyager autrement, dans le respect des cultures et des communautés",
    valeur1Title: "Équité",
    valeur1Desc: "Rémunération juste des artisans et artistes partenaires",
    valeur1Li1: "80% du prix revient directement aux créateurs",
    valeur1Li2: "Contrats transparents et équitables",
    valeur2Title: "Authenticité",
    valeur2Desc: "Expériences réelles sans folklorisation",
    valeur2Li1: "Pratiques culturelles respectées",
    valeur2Li2: "Intervenants locaux certifiés",
    valeur3Title: "Durabilité",
    valeur3Desc: "Impact positif sur les écosystèmes locaux",
    valeur3Li1: "Matériaux naturels et locaux",
    valeur3Li2: "Compensation carbone des voyages",
    valeur4Title: "Transmission",
    valeur4Desc: "Sauvegarde active des savoir-faire ancestraux",
    valeur4Li1: "Programmes de formation jeunes",
    valeur4Li2: "Ateliers intergénérationnels",
    charteTitle: "Notre Charte Éthique",
    charteDesc: "Engagés depuis notre création dans un tourisme responsable et respectueux, nous avons formalisé nos pratiques dans une charte exigeante :",
    charte1Title: "Commerce Équitable",
    charte1Desc: "Prix justes, relations durables et paiements immédiats à nos partenaires locaux",
    charte2Title: "Protocole Culturel",
    charte2Desc: "Validation des expériences par des conseils d'anciens et d'artistes",
    charte3Title: "Écovolontariat",
    charte3Desc: "1 expérience achetée = 1 jour de formation pour un artisan local",
    charteBtnText: "Télécharger notre charte complète (PDF)",
    // Footer
    footerExplorer: "Explorer",
    footerInfos: "Infos",
    footerNewsletter: "Restez informés",
    footerNewsletterDesc: "Abonnez-vous à notre newsletter mensuelle :",
    footerNewsletterBtnText: "S'abonner",
    footerBadgeEco: "Tourisme responsable",
    footerBadgeFair: "Commerce équitable",
    footerLegal: "© 2023 Nomad'Art Afreek. Tous droits réservés.",
    footerLinkExperiences: "Expériences",
    footerLinkArtistes: "Artistes",
    footerLinkDestinations: "Destinations",
    footerLinkFestivals: "Festivals",
    footerLinkBlog: "Blog",
    footerLinkFaq: "FAQ",
    footerLinkConditions: "Conditions",
    footerLinkConfidentialite: "Confidentialité",
    footerLinkEthique: "Charte éthique",
    footerLinkContact: "Contact"
  },
  en: {
    navDestinations: "Destinations",
    navArtistes: "Artists",
    navExperiences: "Experiences",
    navEthique: "Our Ethics",
    headerReserver: "Book",
    heroTitle: "African Art is Lived, Not Just Watched",
    heroSubtitle: "Dive into a unique experience of artistic encounters across West Africa",
    aboutTitle: "About Nomad'Art Afreek",
    aboutP1: "Nomad'Art Afreek is much more than a travel platform. It's a gateway to the cultural soul of West Africa. Every destination, artist, and experience we offer is designed to awaken your senses and nourish your spirit.",
    aboutP2: "Our mission? To weave human connections through art, tradition, and innovation. Join a community of curious explorers, art lovers, and meaning creators.",
    aboutExplore: "Explore experiences",
    destTitle: "Our Destinations",
    destSubtitle: "A journey through West Africa",
    dest1Title: "Dakar, Senegal",
    dest1Desc: "Discover contemporary Senegalese art...",
    dest1Date: "March 2024",
    dest2Title: "Bamako, Mali",
    dest2Desc: "Immersion in traditional sculpture...",
    dest2Date: "June 2024",
    dest3Title: "Abidjan, Ivory Coast",
    dest3Desc: "Exploring traditional music...",
    dest3Date: "September 2024",
    artTitle: "Meet Our Exceptional Artisans",
    artSubtitle: "Discover the talents that make the soul of West Africa vibrate",
    labelCountryText: "Country:",
    countryAll: "All",
    countrySenegal: "Senegal",
    countryMali: "Mali",
    countryCoteIvoire: "Ivory Coast",
    labelArtText: "Discipline:",
    artAll: "All",
    artTextile: "Textile",
    artSculpture: "Sculpture",
    artMusique: "Music",
    artPeinture: "Painting",
    artistSearch: "Search for an artist...",
    artistSearchBtn: "",
    promoTitle: "Are you an artist?",
    promoDesc: "Join our network and increase your international visibility",
    promoCta: "Apply now",
    experiencesTitle: "Immersive Experiences",
    experiencesSubtitle: "Experience African art like never before",
    exp1Title: "Creative Workshop",
    exp1Desc: "Dive into artistic creation with master local artisans. Painting, sculpture, weaving... an authentic immersion!",
    exp1Btn: "Discover",
    exp2Title: "Intimate Concert",
    exp2Desc: "Feel the rhythm of ancestral music during private concerts with West African griots and percussionists.",
    exp2Btn: "Discover",
    exp3Title: "Local Gastronomy",
    exp3Desc: "Taste the authentic flavors of each region. Colorful markets, family kitchens, culinary secrets passed down through generations.",
    exp3Btn: "Discover",
    ethiqueTitle: "Our Ethics",
    ethiqueSubtitle: "Travel differently, respecting cultures and communities",
    valeur1Title: "Equity",
    valeur1Desc: "Fair remuneration for partner artisans and artists",
    valeur1Li1: "80% of the price goes directly to creators",
    valeur1Li2: "Transparent and fair contracts",
    valeur2Title: "Authenticity",
    valeur2Desc: "Real experiences without folklorization",
    valeur2Li1: "Cultural practices respected",
    valeur2Li2: "Certified local speakers",
    valeur3Title: "Sustainability",
    valeur3Desc: "Positive impact on local ecosystems",
    valeur3Li1: "Natural and local materials",
    valeur3Li2: "Carbon offset for travel",
    valeur4Title: "Transmission",
    valeur4Desc: "Active safeguarding of ancestral know-how",
    valeur4Li1: "Youth training programs",
    valeur4Li2: "Intergenerational workshops",
    charteTitle: "Our Ethical Charter",
    charteDesc: "Since our creation, we have been committed to responsible and respectful tourism, formalized in a demanding charter:",
    charte1Title: "Fair Trade",
    charte1Desc: "Fair prices, lasting relationships, and immediate payments to our local partners",
    charte2Title: "Cultural Protocol",
    charte2Desc: "Validation of experiences by councils of elders and artists",
    charte3Title: "Ecovolunteering",
    charte3Desc: "1 experience purchased = 1 day of training for a local artisan",
    charteBtnText: "Download our full charter (PDF)",
    footerExplorer: "Explore",
    footerInfos: "Info",
    footerNewsletter: "Stay informed",
    footerNewsletterDesc: "Subscribe to our monthly newsletter:",
    footerNewsletterBtnText: "Subscribe",
    footerBadgeEco: "Responsible tourism",
    footerBadgeFair: "Fair trade",
    footerLegal: "© 2023 Nomad'Art Afreek. All rights reserved.",
    footerLinkExperiences: "Experiences",
    footerLinkArtistes: "Artists",
    footerLinkDestinations: "Destinations",
    footerLinkFestivals: "Festivals",
    footerLinkBlog: "Blog",
    footerLinkFaq: "FAQ",
    footerLinkConditions: "Terms",
    footerLinkConfidentialite: "Privacy",
    footerLinkEthique: "Ethical charter",
    footerLinkContact: "Contact"
  }
};

// Fonction pour mettre à jour tous les textes selon la langue
function updateTexts(lang) {
  const t = translations[lang];
  if (!t) return;
  // Header
  let el;
  el = document.getElementById('nav-destinations'); if (el) el.textContent = t.navDestinations;
  el = document.getElementById('nav-artistes'); if (el) el.textContent = t.navArtistes;
  el = document.getElementById('nav-experiences'); if (el) el.textContent = t.navExperiences;
  el = document.getElementById('nav-ethique'); if (el) el.textContent = t.navEthique;
  el = document.getElementById('header-reserver-text'); if (el) el.textContent = t.headerReserver;
  // Hero
  el = document.getElementById('hero-title'); if (el) el.textContent = t.heroTitle;
  el = document.getElementById('hero-subtitle'); if (el) el.textContent = t.heroSubtitle;
  // À propos
  el = document.getElementById('about-title'); if (el) el.textContent = t.aboutTitle;
  el = document.getElementById('about-p1'); if (el) el.textContent = t.aboutP1;
  el = document.getElementById('about-p2'); if (el) el.textContent = t.aboutP2;
  el = document.getElementById('about-explore'); if (el) el.textContent = t.aboutExplore;
  // Destinations
  el = document.getElementById('dest-title'); if (el) el.textContent = t.destTitle;
  el = document.getElementById('dest-subtitle'); if (el) el.textContent = t.destSubtitle;
  el = document.getElementById('dest1-title'); if (el) el.textContent = t.dest1Title;
  el = document.getElementById('dest1-desc'); if (el) el.textContent = t.dest1Desc;
  el = document.getElementById('dest1-date'); if (el) el.textContent = t.dest1Date;
  el = document.getElementById('dest2-title'); if (el) el.textContent = t.dest2Title;
  el = document.getElementById('dest2-desc'); if (el) el.textContent = t.dest2Desc;
  el = document.getElementById('dest2-date'); if (el) el.textContent = t.dest2Date;
  el = document.getElementById('dest3-title'); if (el) el.textContent = t.dest3Title;
  el = document.getElementById('dest3-desc'); if (el) el.textContent = t.dest3Desc;
  el = document.getElementById('dest3-date'); if (el) el.textContent = t.dest3Date;
  // Artistes
  el = document.getElementById('art-title'); if (el) el.textContent = t.artTitle;
  el = document.getElementById('art-subtitle'); if (el) el.textContent = t.artSubtitle;
  el = document.getElementById('label-country-text'); if (el) el.textContent = t.labelCountryText;
  el = document.getElementById('country-all'); if (el) el.textContent = t.countryAll;
  el = document.getElementById('country-all-option'); if (el) el.textContent = t.countryAll;
  el = document.getElementById('country-senegal'); if (el) el.textContent = t.countrySenegal;
  el = document.getElementById('country-mali'); if (el) el.textContent = t.countryMali;
  el = document.getElementById('country-cote-ivoire'); if (el) el.textContent = t.countryCoteIvoire;
  el = document.getElementById('label-art-text'); if (el) el.textContent = t.labelArtText;
  el = document.getElementById('art-all'); if (el) el.textContent = t.artAll;
  el = document.getElementById('art-all-option'); if (el) el.textContent = t.artAll;
  el = document.getElementById('art-textile'); if (el) el.textContent = t.artTextile;
  el = document.getElementById('art-sculpture'); if (el) el.textContent = t.artSculpture;
  el = document.getElementById('art-musique'); if (el) el.textContent = t.artMusique;
  el = document.getElementById('art-peinture'); if (el) el.textContent = t.artPeinture;
  el = document.getElementById('artist-search'); if (el) el.placeholder = t.artistSearch;
  el = document.getElementById('promo-title'); if (el) el.textContent = t.promoTitle;
  el = document.getElementById('promo-desc'); if (el) el.textContent = t.promoDesc;
  el = document.getElementById('promo-cta'); if (el) el.textContent = t.promoCta;
  // Expériences
  el = document.getElementById('experiences-title'); if (el) el.textContent = t.experiencesTitle;
  el = document.getElementById('experiences-subtitle'); if (el) el.textContent = t.experiencesSubtitle;
  el = document.getElementById('exp1-title'); if (el) el.textContent = t.exp1Title;
  el = document.getElementById('exp1-desc'); if (el) el.textContent = t.exp1Desc;
  el = document.getElementById('exp1-btn'); if (el) el.textContent = t.exp1Btn;
  el = document.getElementById('exp2-title'); if (el) el.textContent = t.exp2Title;
  el = document.getElementById('exp2-desc'); if (el) el.textContent = t.exp2Desc;
  el = document.getElementById('exp2-btn'); if (el) el.textContent = t.exp2Btn;
  el = document.getElementById('exp3-title'); if (el) el.textContent = t.exp3Title;
  el = document.getElementById('exp3-desc'); if (el) el.textContent = t.exp3Desc;
  el = document.getElementById('exp3-btn'); if (el) el.textContent = t.exp3Btn;
  // Éthique
  el = document.getElementById('ethiqueTitle'); if (el) el.textContent = t.ethiqueTitle;
  el = document.getElementById('ethique-subtitle'); if (el) el.textContent = t.ethiqueSubtitle;
  el = document.getElementById('valeur1-title'); if (el) el.textContent = t.valeur1Title;
  el = document.getElementById('valeur1-desc'); if (el) el.textContent = t.valeur1Desc;
  el = document.getElementById('valeur1-li1'); if (el) el.textContent = t.valeur1Li1;
  el = document.getElementById('valeur1-li2'); if (el) el.textContent = t.valeur1Li2;
  el = document.getElementById('valeur2-title'); if (el) el.textContent = t.valeur2Title;
  el = document.getElementById('valeur2-desc'); if (el) el.textContent = t.valeur2Desc;
  el = document.getElementById('valeur2-li1'); if (el) el.textContent = t.valeur2Li1;
  el = document.getElementById('valeur2-li2'); if (el) el.textContent = t.valeur2Li2;
  el = document.getElementById('valeur3-title'); if (el) el.textContent = t.valeur3Title;
  el = document.getElementById('valeur3-desc'); if (el) el.textContent = t.valeur3Desc;
  el = document.getElementById('valeur3-li1'); if (el) el.textContent = t.valeur3Li1;
  el = document.getElementById('valeur3-li2'); if (el) el.textContent = t.valeur3Li2;
  el = document.getElementById('valeur4-title'); if (el) el.textContent = t.valeur4Title;
  el = document.getElementById('valeur4-desc'); if (el) el.textContent = t.valeur4Desc;
  el = document.getElementById('valeur4-li1'); if (el) el.textContent = t.valeur4Li1;
  el = document.getElementById('valeur4-li2'); if (el) el.textContent = t.valeur4Li2;
  el = document.getElementById('charte-title'); if (el) el.textContent = t.charteTitle;
  el = document.getElementById('charte-desc'); if (el) el.textContent = t.charteDesc;
  el = document.getElementById('charte1-title'); if (el) el.textContent = t.charte1Title;
  el = document.getElementById('charte1-desc'); if (el) el.textContent = t.charte1Desc;
  el = document.getElementById('charte2-title'); if (el) el.textContent = t.charte2Title;
  el = document.getElementById('charte2-desc'); if (el) el.textContent = t.charte2Desc;
  el = document.getElementById('charte3-title'); if (el) el.textContent = t.charte3Title;
  el = document.getElementById('charte3-desc'); if (el) el.textContent = t.charte3Desc;
  el = document.getElementById('charte-btn-text'); if (el) el.textContent = t.charteBtnText;
  // Footer
  el = document.getElementById('footer-explorer'); if (el) el.textContent = t.footerExplorer;
  el = document.getElementById('footer-infos'); if (el) el.textContent = t.footerInfos;
  el = document.getElementById('footer-newsletter'); if (el) el.textContent = t.footerNewsletter;
  el = document.getElementById('footer-newsletter-desc'); if (el) el.textContent = t.footerNewsletterDesc;
  el = document.getElementById('footer-newsletter-btn-text'); if (el) el.textContent = t.footerNewsletterBtnText;
  el = document.getElementById('footer-badge-eco'); if (el) el.textContent = t.footerBadgeEco;
  el = document.getElementById('footer-badge-fair'); if (el) el.textContent = t.footerBadgeFair;
  el = document.getElementById('footer-legal'); if (el) el.textContent = t.footerLegal;
  el = document.getElementById('footer-link-experiences'); if (el) el.textContent = t.footerLinkExperiences;
  el = document.getElementById('footer-link-artistes'); if (el) el.textContent = t.footerLinkArtistes;
  el = document.getElementById('footer-link-destinations'); if (el) el.textContent = t.footerLinkDestinations;
  el = document.getElementById('footer-link-festivals'); if (el) el.textContent = t.footerLinkFestivals;
  el = document.getElementById('footer-link-blog'); if (el) el.textContent = t.footerLinkBlog;
  el = document.getElementById('footer-link-faq'); if (el) el.textContent = t.footerLinkFaq;
  el = document.getElementById('footer-link-conditions'); if (el) el.textContent = t.footerLinkConditions;
  el = document.getElementById('footer-link-confidentialite'); if (el) el.textContent = t.footerLinkConfidentialite;
  el = document.getElementById('footer-link-ethique'); if (el) el.textContent = t.footerLinkEthique;
  el = document.getElementById('footer-link-contact'); if (el) el.textContent = t.footerLinkContact;
}

// Gestion du changement de langue
const langSelect = document.getElementById('footer-lang-select');
if (langSelect) {
  langSelect.addEventListener('change', function() {
    updateTexts(this.value);
  });
}
// Initialisation à la langue par défaut (fr)
updateTexts('fr');

// === IMMERSIVE QUIZ LOGIC ===
document.addEventListener('DOMContentLoaded', function() {
  const quizData = {
    fr: [
      {
        question: "Qu'est-ce qui vous attire le plus ?",
        answers: [
          { text: "Découvrir de nouveaux horizons", value: "voyageur" },
          { text: "Créer, m'exprimer par l'art", value: "artiste" },
          { text: "Les deux !", value: "mixte" }
        ]
      },
      {
        question: "Votre activité idéale lors d'un voyage ?",
        answers: [
          { text: "Explorer des lieux, rencontrer des gens", value: "voyageur" },
          { text: "Participer à un atelier créatif", value: "artiste" },
          { text: "Un peu des deux", value: "mixte" }
        ]
      },
      {
        question: "Ce qui vous inspire le plus ?",
        answers: [
          { text: "La diversité culturelle", value: "voyageur" },
          { text: "L'expression artistique", value: "artiste" },
          { text: "L'échange humain et créatif", value: "mixte" }
        ]
      }
    ],
    en: [
      {
        question: "What attracts you the most?",
        answers: [
          { text: "Discovering new horizons", value: "voyager" },
          { text: "Creating, expressing myself through art", value: "artist" },
          { text: "Both!", value: "mixed" }
        ]
      },
      {
        question: "Your ideal activity while traveling?",
        answers: [
          { text: "Exploring places, meeting people", value: "voyager" },
          { text: "Joining a creative workshop", value: "artist" },
          { text: "A bit of both", value: "mixed" }
        ]
      },
      {
        question: "What inspires you the most?",
        answers: [
          { text: "Cultural diversity", value: "voyager" },
          { text: "Artistic expression", value: "artist" },
          { text: "Human and creative exchange", value: "mixed" }
        ]
      }
    ]
  };
  const resultsData = {
    fr: {
      voyageur: {
        title: "Profil Voyageur",
        desc: "Vous êtes un explorateur dans l'âme, avide de découvertes et de rencontres. Les expériences immersives sont faites pour élargir vos horizons !",
        detail: "Laissez-vous guider à travers l'Afrique de l'Ouest, entre traditions et modernité."
      },
      artiste: {
        title: "Profil Artiste",
        desc: "La création et l'expression artistique sont au cœur de votre voyage. Vous vibrez au contact de l'art et des créateurs locaux !",
        detail: "Participez à des ateliers, collaborez avec des artistes, exprimez votre créativité."
      },
      mixte: {
        title: "Profil Voyageur-Artiste",
        desc: "Vous aimez autant explorer que créer. L'expérience Nomad'Art Afreek est faite pour vous !",
        detail: "Vivez le meilleur des deux mondes : immersion culturelle et expression artistique."
      }
    },
    en: {
      voyager: {
        title: "Traveler Profile",
        desc: "You are an explorer at heart, eager for discoveries and encounters. Immersive experiences are made to broaden your horizons!",
        detail: "Let yourself be guided through West Africa, between tradition and modernity."
      },
      artist: {
        title: "Artist Profile",
        desc: "Creation and artistic expression are at the heart of your journey. You thrive on art and meeting local creators!",
        detail: "Join workshops, collaborate with artists, express your creativity."
      },
      mixed: {
        title: "Traveler-Artist Profile",
        desc: "You love both exploring and creating. The Nomad'Art Afreek experience is made for you!",
        detail: "Live the best of both worlds: cultural immersion and artistic expression."
      }
    }
  };
  let currentLang = document.documentElement.lang || 'fr';
  const quizSection = document.getElementById('quiz-section');
  const quizBody = document.getElementById('quiz-body');
  let step = 0;
  let answers = [];
  function renderQuiz() {
    const ctaBottom = document.getElementById('cta-festival-bottom');
    // Gestion du bouton flottant
    let ctaFloating = document.getElementById('quiz-cta-floating');
    if (!ctaFloating) {
      ctaFloating = document.createElement('a');
      ctaFloating.id = 'quiz-cta-floating';
      ctaFloating.className = 'cta-floating';
      ctaFloating.href = '#';
      ctaFloating.innerHTML = `<i class="fas fa-ticket-alt"></i> Réserver maintenant pour le festival`;
      document.body.appendChild(ctaFloating);
    }
    ctaFloating.classList.remove('visible');
    ctaFloating.style.animation = '';
    if (step < quizData[currentLang].length) {
      if(ctaBottom) ctaBottom.style.display = 'none';
      const q = quizData[currentLang][step];
      quizBody.innerHTML = `<div class='quiz-question'>${q.question}</div><div class='quiz-answers'></div><div class='quiz-feedback' style='min-height:28px;margin-top:0.7rem;text-align:center;color:#A84448;font-size:1.01rem;'></div>`;
      const answersDiv = quizBody.querySelector('.quiz-answers');
      const feedbackDiv = quizBody.querySelector('.quiz-feedback');
      q.answers.forEach((a, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.textContent = a.text;
        btn.onclick = () => {
          // Message personnalisé selon la réponse
          let feedback = '';
          if(currentLang==='fr') {
            if(a.value==='voyageur') feedback = "L'appel de l'aventure !";
            if(a.value==='artiste') feedback = 'La créativité vous anime !';
            if(a.value==='mixte') feedback = 'Un bel équilibre !';
          } else {
            if(a.value==='voyager') feedback = 'The call of adventure!';
            if(a.value==='artist') feedback = 'Creativity drives you!';
            if(a.value==='mixed') feedback = 'A perfect balance!';
          }
          feedbackDiv.textContent = feedback;
          btn.classList.add('selected');
          setTimeout(()=>{
            answers.push(a.value);
            step++;
            renderQuiz();
          }, 650);
        };
        answersDiv.appendChild(btn);
      });
    } else {
      // Afficher un message de remerciement avant le résultat
      let thankYouMsg = currentLang==='fr' ? 'Merci de votre réponse !' : 'Thank you for your answer!';
      quizBody.innerHTML = `<div class='quiz-result' style='min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;'><span style='font-size:2.2rem;margin-bottom:0.7rem;'>🙏</span><div style='font-size:1.18rem;color:#A84448;font-weight:700;'>${thankYouMsg}</div></div>`;
      setTimeout(()=>{
        // Calcul du profil
        let counts = { voyageur: 0, artiste: 0, mixte: 0, voyager: 0, artist: 0, mixed: 0 };
        answers.forEach(a => { counts[a] = (counts[a]||0)+1; });
        let resultKey = Object.keys(counts).reduce((a,b)=>counts[a]>=counts[b]?a:b);
        // Harmonisation clé pour fr/en
        if(resultKey==='voyageur') resultKey='voyager';
        if(resultKey==='artiste') resultKey='artist';
        if(resultKey==='mixte') resultKey='mixed';
        // Icône immersive selon le profil
        let icon = '🌍';
        if(resultKey==='artist') icon = '🎨';
        if(resultKey==='mixed') icon = '🤝';
        const result = resultsData[currentLang][resultKey] || resultsData['fr'][resultKey];
        // Message d'action selon le profil
        let actionBtn = '';
        let bookBtn = '';
        if(currentLang==='fr') {
          if(resultKey==='voyager') actionBtn = `<a href='index.html#experiences' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Explorer les expériences</a>`;
          if(resultKey==='artist') actionBtn = `<a href='index.html#artistes' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Découvrir les artistes</a>`;
          if(resultKey==='mixed') actionBtn = `<a href='index.html#experiences' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Vivre l'aventure Nomad'Art</a>`;
          bookBtn = `<a href='#' class='quiz-btn' style='margin-top:1.3rem;display:inline-block;background:linear-gradient(90deg,#A84448 60%,#FFD700 100%);color:#fff;font-size:1.13rem;font-weight:700;'>Réserver dès maintenant pour le prochain festival</a>`;
        } else {
          if(resultKey==='voyager') actionBtn = `<a href='index.html#experiences' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Explore experiences</a>`;
          if(resultKey==='artist') actionBtn = `<a href='index.html#artistes' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Discover artists</a>`;
          if(resultKey==='mixed') actionBtn = `<a href='index.html#experiences' class='quiz-btn' style='margin-top:1.1rem;display:inline-block;'>Live the Nomad'Art adventure</a>`;
          bookBtn = `<a href='#' class='quiz-btn' style='margin-top:1.3rem;display:inline-block;background:linear-gradient(90deg,#A84448 60%,#FFD700 100%);color:#fff;font-size:1.13rem;font-weight:700;'>Book now for the next festival</a>`;
        }
        quizBody.innerHTML = `<div class='quiz-result'><span class='result-icon'>${icon}</span><h3 class='result-title'>${result.title}</h3><p class='result-text'>${result.desc}</p><div class='result-detail'>${result.detail}</div><button class='quiz-btn' id='quiz-restart'>${currentLang==='fr'?'Recommencer':'Restart'}</button>${actionBtn}${bookBtn}</div>`;
        // Affiche le bouton flottant
        ctaFloating.classList.add('visible');
        setTimeout(()=>{
          ctaFloating.style.animation = 'pulse 1.5s infinite';
        }, 1000);
        document.getElementById('quiz-restart').onclick = () => {
          step=0; answers=[]; renderQuiz(); if(ctaBottom) ctaBottom.style.display = 'block';
          ctaFloating.classList.remove('visible');
          ctaFloating.style.animation = '';
        };
      }, 1200);
    }
  }
  // Langue dynamique si changement via le footer
  const langSelect = document.getElementById('footer-lang-select');
  if(langSelect) {
    langSelect.addEventListener('change', function() {
      currentLang = this.value;
      step=0; answers=[]; renderQuiz();
    });
  }
  // Initialisation
  if(quizBody) renderQuiz();
});

// Ajout : ouverture de la modale artiste au clic
document.querySelectorAll('.artist-cta').forEach(button => {
  button.addEventListener('click', function() {
    const artistId = this.dataset.artistId;
    const artist = artistsData.find(a => a.id === artistId);
    if (!artist) return;
    document.getElementById('artist-modal-body').innerHTML = `
      <div style="text-align:center;">
        <img src="${artist.img}" alt="${artist.name}" style="width:120px;border-radius:50%;margin-bottom:1rem;">
        <h2>${artist.name}</h2>
        <p><strong>Pays :</strong> ${artist.country}</p>
        <p><strong>Discipline :</strong> ${artist.art}</p>
        <p><strong>Spécialité :</strong> ${artist.specialty}</p>
        <p style="margin-top:1rem;">${artist.bio}</p>
      </div>
    `;
    document.getElementById('artist-modal').style.display = 'flex';
  });
});
// Fermeture de la modale
const closeBtn = document.getElementById('artist-modal-close');
if (closeBtn) {
  closeBtn.onclick = function() {
    document.getElementById('artist-modal').style.display = 'none';
  };
}
window.onclick = function(event) {
  const modal = document.getElementById('artist-modal');
  if (event.target === modal) modal.style.display = 'none';
};

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('artist-cta')) {
    document.getElementById('artist-modal-body').innerHTML = `
      <div style="text-align:center;padding:2em;">
        <h2>Portfolio de l'artiste bientôt disponible.</h2>
      </div>
    `;
    document.getElementById('artist-modal').style.display = 'block';
  }
  if (e.target.id === 'artist-modal-close') {
    document.getElementById('artist-modal').style.display = 'none';
  }
});

// Message "bientôt disponible" pour le bouton Découvrir expérience 1

document.addEventListener('DOMContentLoaded', function() {
  var exp1Btn = document.getElementById('exp1-btn');
  if (exp1Btn) {
    exp1Btn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Ce contenu sera bientôt disponible');
    });
  }
});

// Message "bientôt disponible" pour tous les boutons Découvrir des expériences

document.addEventListener('DOMContentLoaded', function() {
  var timelineBtns = document.querySelectorAll('.timeline-btn');
  timelineBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Ce contenu sera bientôt disponible');
    });
  });
});