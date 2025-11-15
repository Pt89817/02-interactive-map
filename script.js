    const locations = [
      {
        id: 1,
        name: "Taj Mahal",
        category: "Monument",
        lat: 27.1751,
        lng: 78.0421,
        description: "Iconic white marble mausoleum in Agra, built by Mughal Emperor Shah Jahan. UNESCO World Heritage Site and one of the Seven Wonders of the World.",
        icon: "🕌",
        color: "#10b981"
      },
      {
        id: 2,
        name: "India Gate",
        category: "War Memorial",
        lat: 28.6129,
        lng: 77.2295,
        description: "War memorial located in New Delhi, built to honor 70,000 Indian soldiers who died in World War I. A prominent landmark at the heart of the capital.",
        icon: "🏛️",
        color: "#3b82f6"
      },
      {
        id: 3,
        name: "Gateway of India",
        category: "Monument",
        lat: 18.9220,
        lng: 72.8347,
        description: "Historic arch-monument in Mumbai, built during the 20th century to commemorate the visit of King George V and Queen Mary to India.",
        icon: "🏰",
        color: "#f59e0b"
      },
      {
        id: 4,
        name: "Golden Temple",
        category: "Religious Site",
        lat: 31.6200,
        lng: 74.8765,
        description: "The holiest Gurdwara of Sikhism, located in Amritsar, Punjab. Known for its stunning golden dome and spiritual significance.",
        icon: "⛩️",
        color: "#fbbf24"
      },
      {
        id: 5,
        name: "Qutub Minar",
        category: "Historical Tower",
        lat: 28.5244,
        lng: 77.1855,
        description: "75-meter tall victory tower in Delhi, built in 1193. UNESCO World Heritage Site and finest example of Indo-Islamic architecture.",
        icon: "🗼",
        color: "#ef4444"
      },
      {
        id: 6,
        name: "Hawa Mahal",
        category: "Palace",
        lat: 26.9239,
        lng: 75.8267,
        description: "Palace of Winds in Jaipur, Rajasthan. Built in 1799 with 953 small windows, designed to allow royal ladies to observe street festivals.",
        icon: "🏯",
        color: "#ec4899"
      },
      {
        id: 7,
        name: "Mysore Palace",
        category: "Royal Palace",
        lat: 12.3051,
        lng: 76.6551,
        description: "Historical palace in Mysore, Karnataka. Official residence of the Wadiyar dynasty, known for its Indo-Saracenic architecture.",
        icon: "👑",
        color: "#8b5cf6"
      },
      {
        id: 8,
        name: "Victoria Memorial",
        category: "Museum",
        lat: 22.5448,
        lng: 88.3426,
        description: "Large marble building in Kolkata, dedicated to Queen Victoria. Now a museum showcasing India's colonial history and art.",
        icon: "🏛️",
        color: "#22c55e"
      }
    ];

    // Initialize map centered on India
    const map = L.map('map').setView([23.5937, 78.9629], 5);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    // Store markers
    const markers = {};

    // Create custom icon
    function createCustomIcon(iconText, color) {
      return L.divIcon({
        html: `
                    <div style="position: relative;">
                        <div style="
                            background-color: ${color};
                            width: 40px;
                            height: 40px;
                            border-radius: 50% 50% 50% 0;
                            transform: rotate(-45deg);
                            border: 3px solid white;
                            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                        "></div>
                        <div style="
                            position: absolute;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -60%) rotate(45deg);
                            font-size: 20px;
                        ">${iconText}</div>
                    </div>
                `,
        className: 'custom-marker',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
      });
    }

    // Add markers to map
    locations.forEach(location => {
      const marker = L.marker([location.lat, location.lng], {
        icon: createCustomIcon(location.icon, location.color)
      }).addTo(map);

      // Create popup content
      const popupContent = `
                <div class="popup-content">
                    <div class="popup-icon">${location.icon}</div>
                    <div class="popup-title">${location.name}</div>
                    <div class="popup-category">${location.category}</div>
                    <div class="popup-description">${location.description}</div>
                    <div class="popup-coordinates">
                        📍 ${location.lat.toFixed(4)}°, ${location.lng.toFixed(4)}°
                    </div>
                </div>
            `;

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'custom-popup'
      });

      // Add click event with animation
      marker.on('click', function () {
        map.setView([location.lat, location.lng], 14, {
          animate: true,
          duration: 1
        });
      });

      markers[location.id] = marker;
    });

    // Populate legend
    const legendItems = document.getElementById('legendItems');
    locations.forEach(location => {
      const item = document.createElement('div');
      item.className = 'legend-item';
      item.innerHTML = `
                <div class="legend-color" style="background-color: ${location.color}"></div>
                <span class="legend-name">${location.name}</span>
            `;
      item.onclick = () => {
        map.setView([location.lat, location.lng], 14, {
          animate: true,
          duration: 1
        });
        markers[location.id].openPopup();
      };
      legendItems.appendChild(item);
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();

      if (query === '') {
        searchResults.style.display = 'none';
        return;
      }

      const filtered = locations.filter(loc =>
        loc.name.toLowerCase().includes(query) ||
        loc.category.toLowerCase().includes(query)
      );

      if (filtered.length > 0) {
        searchResults.innerHTML = filtered.map(loc => `
                    <div class="search-result-item" data-id="${loc.id}">
                        <div class="result-icon">${loc.icon}</div>
                        <div class="result-info">
                            <h3>${loc.name}</h3>
                            <p>${loc.category}</p>
                        </div>
                    </div>
                `).join('');
        searchResults.style.display = 'block';
      } else {
        searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
        searchResults.style.display = 'block';
      }
    });

    // Handle search result clicks
    searchResults.addEventListener('click', function (e) {
      const item = e.target.closest('.search-result-item');
      if (item && item.dataset.id) {
        const location = locations.find(loc => loc.id == item.dataset.id);
        if (location) {
          map.setView([location.lat, location.lng], 14, {
            animate: true,
            duration: 1
          });
          markers[location.id].openPopup();
          searchInput.value = '';
          searchResults.style.display = 'none';
        }
      }
    });

    // Close search results when clicking outside
    document.addEventListener('click', function (e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });

    // Reset map view
    function resetMapView() {
      map.setView([23.5937, 78.9629], 5, {
        animate: true,
        duration: 1
      });
      map.closePopup();
    }

    // Add some interactivity on map load
    setTimeout(() => {
      console.log('Interactive Map Loaded Successfully!');
      console.log(`Total Locations: ${locations.length}`);
    }, 1000);
  