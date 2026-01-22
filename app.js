// ASU Campus Map - Enhanced Version with Dropdown Filters

// ============ STATE ============
let userLocation = null;
let userMarker = null;
let routeLine = null;
let activeMarker = null;
let activeBuildingId = null;
let currentCampus = 'all';
let currentCategory = 'all';
let favorites = JSON.parse(localStorage.getItem('asumap_favorites') || '[]');
const markers = {};

// ============ SIDEBAR TOGGLE ============
function initializeSidebarToggle() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const toggleIcon = document.getElementById('toggle-icon');

    // Set initial icon
    toggleIcon.innerHTML = getIcon('chevronLeft', 20);

    toggleBtn.addEventListener('click', () => {
        const isCollapsed = sidebar.classList.toggle('collapsed');

        // Update button position
        if (isCollapsed) {
            toggleBtn.style.left = '20px';
        } else {
            toggleBtn.style.left = '380px';
        }

        // Invalidate map size after transition
        setTimeout(() => {
            map.invalidateSize();
        }, 300);
    });
}

// ============ ICON INITIALIZATION ============
function initializeIcons() {
    // Sidebar toggle icon
    document.getElementById('toggle-icon').innerHTML = getIcon('chevronLeft', 20);

    // Logo icon
    document.getElementById('logo-icon').innerHTML = getIcon('mapPin', 28);

    // Dark mode toggle icons
    document.getElementById('moon-icon').innerHTML = getIcon('moon', 18);
    document.getElementById('sun-icon').innerHTML = getIcon('sun', 18);

    // Navigation/Location button icon
    document.getElementById('nav-icon').innerHTML = getIcon('navigation', 18);

    // Search icon
    document.getElementById('search-icon').innerHTML = getIcon('search', 18);

    // Dropdown icons
    document.getElementById('campus-dropdown-icon').innerHTML = getIcon('mapPinArea', 18);
    document.getElementById('campus-chevron').innerHTML = getIcon('chevronDown', 16);
    document.getElementById('type-dropdown-icon').innerHTML = getIcon('layers', 18);
    document.getElementById('type-chevron').innerHTML = getIcon('chevronDown', 16);

    // Favorites section icon
    document.getElementById('fav-section-icon').innerHTML = getIcon('starFilled', 16);

    // Buildings section icon
    document.getElementById('building-section-icon').innerHTML = getIcon('building', 16);

    // Route bar icons
    document.getElementById('footprints-icon').innerHTML = getIcon('footprints', 18);
    document.getElementById('ruler-icon').innerHTML = getIcon('ruler', 18);
    document.getElementById('clear-route-icon').innerHTML = getIcon('x', 16);

    // Info panel icons
    document.getElementById('fav-btn-icon').innerHTML = getIcon('star', 20);
    document.getElementById('close-icon').innerHTML = getIcon('x', 20);
    document.getElementById('address-icon').innerHTML = getIcon('mapPin', 16);
    document.getElementById('hours-icon').innerHTML = getIcon('clock', 16);
    document.getElementById('directions-icon').innerHTML = getIcon('navigation', 18);
    document.getElementById('external-icon').innerHTML = getIcon('externalLink', 18);

    // Add check icons to dropdown items
    document.querySelectorAll('.item-check').forEach(el => {
        el.innerHTML = getIcon('check', 14);
    });
}

// ============ DROPDOWN INITIALIZATION ============
function initializeDropdowns() {
    // Campus dropdown
    const campusDropdown = document.getElementById('campus-dropdown');
    const campusTrigger = document.getElementById('campus-trigger');
    const campusMenu = document.getElementById('campus-menu');

    campusTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllDropdowns();
        campusDropdown.classList.toggle('open');
    });

    campusMenu.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
            const campus = item.dataset.campus;
            currentCampus = campus;

            // Update active state
            campusMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update selected text
            document.getElementById('campus-selected').textContent = item.querySelector('span:last-child').textContent;

            // Close dropdown and apply filters
            campusDropdown.classList.remove('open');

            // Center map on campus
            const center = campusCenters[currentCampus];
            map.setView([center.lat, center.lng], center.zoom);

            applyFilters();
        });
    });

    // Building Type dropdown
    initializeTypeDropdown();

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            closeAllDropdowns();
        }
    });
}

function initializeTypeDropdown() {
    const typeDropdown = document.getElementById('type-dropdown');
    const typeTrigger = document.getElementById('type-trigger');
    const typeMenu = document.getElementById('type-menu');

    // Build type menu items
    const typeCategories = [
        { id: 'all', label: 'All Types' },
        { id: 'academic', label: 'Academic' },
        { id: 'library', label: 'Library' },
        { id: 'dining', label: 'Dining' },
        { id: 'housing', label: 'Housing' },
        { id: 'recreation', label: 'Recreation' },
        { id: 'athletics', label: 'Athletics' },
        { id: 'services', label: 'Services' },
        { id: 'arts', label: 'Arts & Culture' }
    ];

    typeMenu.innerHTML = typeCategories.map(cat => {
        const iconName = categoryIconMap[cat.id] || 'building';
        return `
            <button class="dropdown-item ${cat.id === 'all' ? 'active' : ''}" data-category="${cat.id}">
                <span class="item-check">${getIcon('check', 14)}</span>
                <span class="dropdown-item-icon">${getIcon(iconName, 16)}</span>
                <span>${cat.label}</span>
            </button>
        `;
    }).join('');

    typeTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllDropdowns();
        typeDropdown.classList.toggle('open');
    });

    typeMenu.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            currentCategory = category;

            // Update active state
            typeMenu.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Update selected text
            document.getElementById('type-selected').textContent = item.querySelector('span:last-child').textContent;

            // Close dropdown and apply filters
            typeDropdown.classList.remove('open');
            applyFilters();
        });
    });
}

function closeAllDropdowns() {
    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
}

// ============ MAP INITIALIZATION ============
const map = L.map('map', {
    zoomControl: true,
    scrollWheelZoom: true
}).setView([33.4195, -111.9330], 16);

// Add CartoDB Voyager tiles (cleaner look)
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    maxZoom: 19
}).addTo(map);

// ============ MARKER CREATION ============
const createMarkerIcon = (category, isActive = false) => {
    const iconName = categoryIconMap[category] || 'building';
    const size = isActive ? 50 : 40;
    const iconSize = isActive ? 24 : 20;

    return L.divIcon({
        className: 'custom-marker',
        html: `<div class="marker-pin ${isActive ? 'active' : ''}">
            ${getIcon(iconName, iconSize)}
        </div>`,
        iconSize: [size, size],
        iconAnchor: [size/2, size/2]
    });
};

const createUserMarker = () => {
    return L.divIcon({
        className: 'custom-marker',
        html: '<div class="user-marker"><div class="pulse"></div></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

// Create markers for all buildings
buildings.forEach(building => {
    const marker = L.marker([building.lat, building.lng], {
        icon: createMarkerIcon(building.category, false),
        riseOnHover: true
    }).addTo(map);

    // Show tooltip on hover (not popup)
    marker.bindTooltip(`
        <div class="marker-tooltip">
            <div class="tooltip-name">${building.name}</div>
            <div class="tooltip-code">${building.code}</div>
        </div>
    `, {
        direction: 'top',
        offset: [0, -20],
        className: 'custom-tooltip'
    });

    // Click opens info panel
    marker.on('click', () => selectBuilding(building.id));
    markers[building.id] = marker;
});

// ============ BUILDING SELECTION ============
function selectBuilding(buildingId) {
    const building = buildings.find(b => b.id === buildingId);
    if (!building) return;

    // Reset previous active marker
    if (activeMarker && activeBuildingId) {
        const prevBuilding = buildings.find(b => b.id === activeBuildingId);
        if (prevBuilding) {
            activeMarker.setIcon(createMarkerIcon(prevBuilding.category, false));
        }
    }

    // Set new active marker
    activeMarker = markers[buildingId];
    activeMarker.setIcon(createMarkerIcon(building.category, true));
    activeBuildingId = buildingId;

    // Center map on building
    map.setView([building.lat, building.lng], 17);

    // Update info panel
    const categoryLabel = categories[building.category]?.label || building.category;
    const iconName = categoryIconMap[building.category] || 'building';

    document.getElementById('category-badge-icon').innerHTML = getIcon(iconName, 14);
    document.getElementById('category-badge-text').textContent = categoryLabel;
    document.getElementById('info-name').textContent = building.name;
    document.getElementById('info-code').textContent = building.code;
    document.getElementById('info-address').textContent = building.address;
    document.getElementById('info-hours').textContent = building.hours || 'Hours not available';
    document.getElementById('info-description').textContent = building.description || '';

    // Departments
    const deptContainer = document.getElementById('info-departments');
    if (building.departments && building.departments.length > 0) {
        deptContainer.innerHTML = building.departments.map(d => `<span class="dept-tag">${d}</span>`).join('');
        document.getElementById('info-departments-row').style.display = 'block';
    } else {
        document.getElementById('info-departments-row').style.display = 'none';
    }

    // Amenities
    const amenitiesContainer = document.getElementById('info-amenities');
    if (building.amenities && building.amenities.length > 0) {
        amenitiesContainer.innerHTML = building.amenities.map(a => {
            const iconKey = amenityIconMapping[a] || 'check';
            const label = a.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
            return `<div class="amenity-item">
                <span class="amenity-icon">${getIcon(iconKey, 16)}</span>
                <span>${label}</span>
            </div>`;
        }).join('');
        document.getElementById('info-amenities-row').style.display = 'block';
    } else {
        document.getElementById('info-amenities-row').style.display = 'none';
    }

    // Nearby buildings
    updateNearbyBuildings(building);

    // Update favorite button
    const favBtn = document.getElementById('favorite-btn');
    const favIcon = document.getElementById('fav-btn-icon');
    if (favorites.includes(buildingId)) {
        favBtn.classList.add('active');
        favIcon.innerHTML = getIcon('starFilled', 20);
    } else {
        favBtn.classList.remove('active');
        favIcon.innerHTML = getIcon('star', 20);
    }

    // Google Maps link
    document.getElementById('info-directions').href =
        `https://www.google.com/maps/dir/?api=1&destination=${building.lat},${building.lng}`;

    // Show info panel
    document.getElementById('info-panel').classList.remove('hidden');

    // Update building list active state
    document.querySelectorAll('.building-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.id == buildingId) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });

    // Close search results and dropdowns
    document.getElementById('search-results').classList.remove('active');
    closeAllDropdowns();
}

// ============ NEARBY BUILDINGS ============
function updateNearbyBuildings(building) {
    const nearby = buildings
        .filter(b => b.id !== building.id && b.campus === building.campus)
        .map(b => ({
            ...b,
            distance: getDistance(building.lat, building.lng, b.lat, b.lng)
        }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 4);

    const container = document.getElementById('nearby-buildings');
    container.innerHTML = nearby.map(b => {
        const iconName = categoryIconMap[b.category] || 'building';
        return `
            <div class="nearby-item" data-id="${b.id}">
                <div class="nearby-name">
                    <span class="nearby-icon">${getIcon(iconName, 14)}</span>
                    <span>${b.name}</span>
                </div>
                <span class="nearby-distance">${formatDistance(b.distance)}</span>
            </div>
        `;
    }).join('');

    container.querySelectorAll('.nearby-item').forEach(item => {
        item.addEventListener('click', () => selectBuilding(parseInt(item.dataset.id)));
    });
}

// ============ DISTANCE CALCULATIONS ============
function getDistance(lat1, lng1, lat2, lng2) {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function formatDistance(meters) {
    if (meters < 1000) return `${Math.round(meters)}m`;
    return `${(meters / 1000).toFixed(1)}km`;
}

function getWalkingTime(meters) {
    const minutes = Math.ceil(meters / 83.33);
    if (minutes < 1) return '< 1 min';
    if (minutes === 1) return '1 min';
    return `${minutes} min`;
}

// ============ IN-APP ROUTING ============
function showRoute(fromLat, fromLng, toLat, toLng) {
    clearRoute();

    const distance = getDistance(fromLat, fromLng, toLat, toLng);
    const time = getWalkingTime(distance);

    const midLat = (fromLat + toLat) / 2;
    const midLng = (fromLng + toLng) / 2;

    const offset = 0.0003;
    const angle = Math.atan2(toLng - fromLng, toLat - fromLat);
    const perpAngle = angle + Math.PI / 2;
    const curveLat = midLat + offset * Math.cos(perpAngle);
    const curveLng = midLng + offset * Math.sin(perpAngle);

    routeLine = L.polyline(
        [[fromLat, fromLng], [curveLat, curveLng], [toLat, toLng]],
        {
            color: '#8C1D40',
            weight: 5,
            opacity: 0.8,
            smoothFactor: 1,
            dashArray: '12, 8',
            lineCap: 'round',
            lineJoin: 'round'
        }
    ).addTo(map);

    const decorator = L.polyline(
        [[fromLat, fromLng], [curveLat, curveLng], [toLat, toLng]],
        {
            color: '#FFC627',
            weight: 3,
            opacity: 0.9,
            dashArray: '4, 16',
            lineCap: 'round'
        }
    ).addTo(map);

    routeLine.decorator = decorator;

    const bounds = L.latLngBounds([[fromLat, fromLng], [toLat, toLng]]);
    map.fitBounds(bounds, { padding: [80, 80] });

    document.getElementById('route-time').textContent = time;
    document.getElementById('route-distance').textContent = formatDistance(distance);
    document.getElementById('route-bar').classList.remove('hidden');
}

function clearRoute() {
    if (routeLine) {
        map.removeLayer(routeLine);
        if (routeLine.decorator) {
            map.removeLayer(routeLine.decorator);
        }
        routeLine = null;
    }
    document.getElementById('route-bar').classList.add('hidden');
}

// ============ USER LOCATION ============
document.getElementById('my-location-btn').addEventListener('click', () => {
    const btn = document.getElementById('my-location-btn');
    const status = document.getElementById('location-status');

    if (!navigator.geolocation) {
        status.textContent = 'Geolocation not supported';
        return;
    }

    btn.classList.add('active');
    status.textContent = 'Finding your location...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            if (userMarker) map.removeLayer(userMarker);

            userMarker = L.marker([userLocation.lat, userLocation.lng], {
                icon: createUserMarker()
            }).addTo(map);

            userMarker.bindPopup('<strong>You are here</strong>');
            map.setView([userLocation.lat, userLocation.lng], 16);

            status.textContent = 'Location found!';
            setTimeout(() => { status.textContent = ''; }, 2000);
        },
        (error) => {
            btn.classList.remove('active');
            const messages = {
                1: 'Location permission denied',
                2: 'Location unavailable',
                3: 'Request timed out'
            };
            status.textContent = messages[error.code] || 'Error getting location';
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
});

// Directions from my location
document.getElementById('directions-from-me').addEventListener('click', () => {
    if (!userLocation) {
        document.getElementById('location-status').textContent = 'Click "Find My Location" first';
        return;
    }

    if (!activeBuildingId) return;

    const building = buildings.find(b => b.id === activeBuildingId);
    if (!building) return;

    showRoute(userLocation.lat, userLocation.lng, building.lat, building.lng);
});

// Clear route button
document.getElementById('clear-route').addEventListener('click', clearRoute);

// ============ CLOSE INFO PANEL ============
document.getElementById('close-panel').addEventListener('click', () => {
    document.getElementById('info-panel').classList.add('hidden');

    if (activeMarker && activeBuildingId) {
        const building = buildings.find(b => b.id === activeBuildingId);
        if (building) {
            activeMarker.setIcon(createMarkerIcon(building.category, false));
        }
        activeMarker = null;
        activeBuildingId = null;
    }

    document.querySelectorAll('.building-item').forEach(item => {
        item.classList.remove('active');
    });
});

// ============ FAVORITES ============
document.getElementById('favorite-btn').addEventListener('click', () => {
    if (!activeBuildingId) return;

    const idx = favorites.indexOf(activeBuildingId);
    const btn = document.getElementById('favorite-btn');
    const icon = document.getElementById('fav-btn-icon');

    if (idx > -1) {
        favorites.splice(idx, 1);
        btn.classList.remove('active');
        icon.innerHTML = getIcon('star', 20);
    } else {
        favorites.push(activeBuildingId);
        btn.classList.add('active');
        icon.innerHTML = getIcon('starFilled', 20);
    }

    localStorage.setItem('asumap_favorites', JSON.stringify(favorites));
    renderFavorites();
});

document.getElementById('clear-favorites').addEventListener('click', () => {
    favorites = [];
    localStorage.setItem('asumap_favorites', JSON.stringify(favorites));
    renderFavorites();
    document.getElementById('favorite-btn').classList.remove('active');
    document.getElementById('fav-btn-icon').innerHTML = getIcon('star', 20);
});

function renderFavorites() {
    const section = document.getElementById('favorites-section');
    const list = document.getElementById('favorites-list');

    if (favorites.length === 0) {
        section.classList.remove('has-favorites');
        return;
    }

    section.classList.add('has-favorites');

    list.innerHTML = favorites.map(id => {
        const building = buildings.find(b => b.id === id);
        if (!building) return '';
        const iconName = categoryIconMap[building.category] || 'building';
        return `<span class="favorite-tag" data-id="${id}">
            <span class="fav-tag-icon">${getIcon(iconName, 12)}</span>
            ${building.name}
        </span>`;
    }).join('');

    list.querySelectorAll('.favorite-tag').forEach(tag => {
        tag.addEventListener('click', () => selectBuilding(parseInt(tag.dataset.id)));
    });
}

// ============ BUILDING LIST ============
function renderBuildingList(buildingsToShow) {
    const container = document.getElementById('buildings');
    const countSpan = document.getElementById('building-count');

    countSpan.textContent = buildingsToShow.length;

    if (buildingsToShow.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <span class="no-results-icon">${getIcon('search', 32)}</span>
                <p>No buildings found</p>
            </div>
        `;
        return;
    }

    container.innerHTML = buildingsToShow.map(building => {
        const iconName = categoryIconMap[building.category] || 'building';
        return `
            <div class="building-item ${building.id === activeBuildingId ? 'active' : ''}" data-id="${building.id}">
                <div class="item-icon">
                    ${getIcon(iconName, 20)}
                </div>
                <div class="item-info">
                    <div class="item-name">${building.name}</div>
                    <div class="item-meta">
                        <span class="item-code">${building.code}</span>
                        <span class="item-campus">${building.campus.charAt(0).toUpperCase() + building.campus.slice(1)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.querySelectorAll('.building-item').forEach(item => {
        item.addEventListener('click', () => selectBuilding(parseInt(item.dataset.id)));
    });
}

// ============ FILTERING ============
function applyFilters() {
    let filtered = buildings;

    if (currentCampus !== 'all') {
        filtered = filtered.filter(b => b.campus === currentCampus);
    }

    if (currentCategory !== 'all') {
        filtered = filtered.filter(b => b.category === currentCategory);
    }

    renderBuildingList(filtered);

    buildings.forEach(building => {
        const marker = markers[building.id];
        const showCampus = currentCampus === 'all' || building.campus === currentCampus;
        const showCategory = currentCategory === 'all' || building.category === currentCategory;

        if (showCampus && showCategory) {
            marker.addTo(map);
        } else {
            marker.remove();
        }
    });
}

// ============ SEARCH ============
const searchInput = document.getElementById('search');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    if (query.length === 0) {
        searchResults.classList.remove('active');
        return;
    }

    const results = buildings.filter(building => {
        const nameMatch = building.name.toLowerCase().includes(query);
        const codeMatch = building.code.toLowerCase().includes(query);
        const deptMatch = building.departments?.some(d => d.toLowerCase().includes(query));
        const categoryMatch = building.category.toLowerCase().includes(query);
        return nameMatch || codeMatch || deptMatch || categoryMatch;
    }).slice(0, 8);

    if (results.length === 0) {
        searchResults.innerHTML = '<div class="no-results">No results found</div>';
    } else {
        searchResults.innerHTML = results.map(building => {
            const iconName = categoryIconMap[building.category] || 'building';
            return `
                <div class="search-result-item" data-id="${building.id}">
                    <div class="result-icon">
                        ${getIcon(iconName, 18)}
                    </div>
                    <div class="result-info">
                        <div class="result-name">${highlightMatch(building.name, query)}</div>
                        <div class="result-meta">${building.code} • ${building.campus}</div>
                    </div>
                </div>
            `;
        }).join('');

        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                selectBuilding(parseInt(item.dataset.id));
                searchInput.value = '';
            });
        });
    }

    searchResults.classList.add('active');
});

function highlightMatch(text, query) {
    const index = text.toLowerCase().indexOf(query);
    if (index === -1) return text;
    return text.substring(0, index) +
           '<strong>' + text.substring(index, index + query.length) + '</strong>' +
           text.substring(index + query.length);
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResults.classList.remove('active');
    }
});

searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const items = searchResults.querySelectorAll('.search-result-item');
        if (items.length > 0) {
            selectBuilding(parseInt(items[0].dataset.id));
            searchInput.value = '';
        }
    }
    if (e.key === 'Escape') {
        searchResults.classList.remove('active');
        searchInput.blur();
    }
});

// ============ DARK MODE ============
const darkModeToggle = document.getElementById('dark-mode-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedMode = localStorage.getItem('asumap_darkmode');

if (savedMode === 'dark' || (savedMode === null && prefersDark)) {
    document.body.classList.add('dark-mode');
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('asumap_darkmode', isDark ? 'dark' : 'light');
});

// ============ INITIALIZATION ============
initializeIcons();
initializeSidebarToggle();
initializeDropdowns();
renderBuildingList(buildings);
renderFavorites();

// Handle URL params
const urlParams = new URLSearchParams(window.location.search);
const codeParam = urlParams.get('code') || urlParams.get('psCode');
if (codeParam) {
    const building = buildings.find(b => b.code.toLowerCase() === codeParam.toLowerCase());
    if (building) {
        setTimeout(() => selectBuilding(building.id), 200);
    }
}

// ============ ADDITIONAL ICON INITIALIZATION ============
function initializeNewIcons() {
    // Quick action icons
    document.getElementById('study-icon').innerHTML = getIcon('bookOpen', 18);
    document.getElementById('calendar-icon').innerHTML = getIcon('calendar', 18);

    // Busyness icon
    document.getElementById('busyness-icon').innerHTML = getIcon('activity', 16);
    document.getElementById('report-icon').innerHTML = getIcon('activity', 14);

    // Add comment icon
    document.getElementById('add-comment-icon').innerHTML = getIcon('plus', 16);

    // Modal icons
    document.getElementById('modal-calendar-icon').innerHTML = getIcon('calendar', 22);
    document.getElementById('modal-study-icon').innerHTML = getIcon('bookOpen', 22);
    document.getElementById('modal-comment-icon').innerHTML = getIcon('messageSquare', 22);
    document.getElementById('modal-busyness-icon').innerHTML = getIcon('activity', 22);
    document.getElementById('next-class-icon').innerHTML = getIcon('clock', 28);
}

// ============ BUSYNESS INDICATORS (CROWDSOURCED) ============
let busynessReports = JSON.parse(localStorage.getItem('asumap_busyness') || 'null') || { ...sampleBusynessReports };

function getBusynessLevel(buildingId) {
    // First check for recent crowdsourced reports (last 60 minutes)
    const reports = busynessReports[buildingId] || [];
    const now = Date.now();
    const recentReports = reports.filter(r => now - r.timestamp < 60 * 60 * 1000); // Last hour

    if (recentReports.length >= 1) {
        // Average recent reports
        const avgLevel = Math.round(recentReports.reduce((sum, r) => sum + r.level, 0) / recentReports.length);
        return { level: avgLevel, source: 'crowdsourced', reportCount: recentReports.length };
    }

    // Fall back to predicted pattern
    const building = buildings.find(b => b.id === buildingId);
    if (!building) return { level: 3, source: 'predicted', reportCount: 0 };

    const nowDate = new Date();
    const hour = nowDate.getHours();
    const day = nowDate.getDay();
    const isWeekend = day === 0 || day === 6;

    const category = building.category;
    const pattern = busynessPatterns[category] || busynessPatterns.default;
    const dayPattern = isWeekend ? pattern.weekend : pattern.weekday;

    return { level: dayPattern[hour] || 3, source: 'predicted', reportCount: 0 };
}

function updateBusynessDisplay(buildingId) {
    const { level, source, reportCount } = getBusynessLevel(buildingId);
    const info = busynessLabels[level];

    const badge = document.getElementById('busyness-status');
    badge.textContent = info.label;
    badge.style.background = info.bgColor;
    badge.style.color = info.color;

    const sourceEl = document.getElementById('busyness-source');
    if (source === 'crowdsourced') {
        sourceEl.textContent = `Based on ${reportCount} student report${reportCount > 1 ? 's' : ''} (last hour)`;
    } else {
        sourceEl.textContent = 'Typical for this time';
    }

    document.getElementById('busyness-row').style.display = 'flex';
}

function initializeBusynessReporting() {
    const modal = document.getElementById('busyness-modal');
    const closeBtn = document.getElementById('close-busyness-modal');
    const overlay = modal.querySelector('.modal-overlay');

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    overlay.addEventListener('click', () => modal.classList.add('hidden'));

    // Option buttons
    document.querySelectorAll('#busyness-options .busyness-option').forEach(btn => {
        btn.addEventListener('click', () => {
            const level = parseInt(btn.dataset.level);
            submitBusynessReport(level);
            modal.classList.add('hidden');
        });
    });
}

function openBusynessModal() {
    if (!activeBuildingId) return;

    const building = buildings.find(b => b.id === activeBuildingId);
    document.getElementById('report-building-name').textContent = building?.name || 'this building';
    document.getElementById('busyness-modal').classList.remove('hidden');
}

function submitBusynessReport(level) {
    if (!activeBuildingId) return;

    const report = {
        level,
        timestamp: Date.now(),
        reporter: 'student'
    };

    if (!busynessReports[activeBuildingId]) {
        busynessReports[activeBuildingId] = [];
    }

    busynessReports[activeBuildingId].unshift(report);

    // Keep only last 20 reports per building
    if (busynessReports[activeBuildingId].length > 20) {
        busynessReports[activeBuildingId] = busynessReports[activeBuildingId].slice(0, 20);
    }

    localStorage.setItem('asumap_busyness', JSON.stringify(busynessReports));
    updateBusynessDisplay(activeBuildingId);
}

// ============ CLASS SCHEDULE ============
let schedule = JSON.parse(localStorage.getItem('asumap_schedule') || 'null');
// Load sample schedule if none exists
if (!schedule || schedule.length === 0) {
    schedule = [...sampleSchedule];
    localStorage.setItem('asumap_schedule', JSON.stringify(schedule));
}

function initializeSchedule() {
    const modal = document.getElementById('schedule-modal');
    const openBtn = document.getElementById('schedule-btn');
    const closeBtn = document.getElementById('close-schedule-modal');
    const overlay = modal.querySelector('.modal-overlay');
    const addBtn = document.getElementById('add-class-btn');

    // Populate building dropdown
    const buildingSelect = document.getElementById('class-building');
    buildings.forEach(b => {
        const option = document.createElement('option');
        option.value = b.id;
        option.textContent = `${b.name} (${b.code})`;
        buildingSelect.appendChild(option);
    });

    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        renderSchedule();
        updateNextClass();
    });

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    overlay.addEventListener('click', () => modal.classList.add('hidden'));

    addBtn.addEventListener('click', addClass);

    document.getElementById('go-to-next-class').addEventListener('click', goToNextClass);

    // Initial render
    renderSchedule();
    updateNextClass();
    setInterval(updateNextClass, 60000); // Update every minute
}

function addClass() {
    const name = document.getElementById('class-name').value.trim();
    const buildingId = parseInt(document.getElementById('class-building').value);
    const room = document.getElementById('class-room').value.trim();
    const days = Array.from(document.querySelectorAll('.day-checkbox:checked')).map(cb => parseInt(cb.value));
    const startTime = document.getElementById('class-start-time').value;
    const endTime = document.getElementById('class-end-time').value;

    if (!name || !buildingId || !startTime || !endTime || days.length === 0) {
        alert('Please fill in all fields');
        return;
    }

    const building = buildings.find(b => b.id === buildingId);

    const newClass = {
        id: Date.now(),
        name,
        buildingId,
        buildingName: building.name,
        buildingCode: building.code,
        room,
        days,
        startTime,
        endTime
    };

    schedule.push(newClass);
    localStorage.setItem('asumap_schedule', JSON.stringify(schedule));

    // Clear form
    document.getElementById('class-name').value = '';
    document.getElementById('class-building').value = '';
    document.getElementById('class-room').value = '';
    document.querySelectorAll('.day-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('class-start-time').value = '';
    document.getElementById('class-end-time').value = '';

    renderSchedule();
    updateNextClass();
}

function deleteClass(classId) {
    schedule = schedule.filter(c => c.id !== classId);
    localStorage.setItem('asumap_schedule', JSON.stringify(schedule));
    renderSchedule();
    updateNextClass();
}

function renderSchedule() {
    const container = document.getElementById('class-list');

    if (schedule.length === 0) {
        container.innerHTML = '<div class="no-classes">No classes added yet</div>';
        return;
    }

    const dayNames = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

    container.innerHTML = schedule.map(c => `
        <div class="class-item" data-id="${c.id}">
            <div class="class-item-info">
                <div class="class-item-name">${c.name}</div>
                <div class="class-item-details">
                    ${c.buildingCode} ${c.room} • ${c.days.map(d => dayNames[d]).join(', ')} • ${formatTime(c.startTime)}-${formatTime(c.endTime)}
                </div>
            </div>
            <div class="class-item-actions">
                <button class="class-action-btn locate" onclick="locateClass(${c.buildingId})" title="Locate">
                    ${getIcon('mapPin', 16)}
                </button>
                <button class="class-action-btn delete" onclick="deleteClass(${c.id})" title="Delete">
                    ${getIcon('x', 16)}
                </button>
            </div>
        </div>
    `).join('');
}

function formatTime(timeStr) {
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${minutes} ${ampm}`;
}

function getNextClass() {
    if (schedule.length === 0) return null;

    const now = new Date();
    const currentDay = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    // Convert day (0=Sun) to our format (1=Mon)
    const dayMap = { 0: null, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: null };
    const today = dayMap[currentDay];

    let nextClass = null;
    let minMinutesUntil = Infinity;

    // Check today's remaining classes
    if (today) {
        schedule.forEach(c => {
            if (c.days.includes(today)) {
                const [startH, startM] = c.startTime.split(':').map(Number);
                const startMinutes = startH * 60 + startM;
                const minutesUntil = startMinutes - currentTime;

                if (minutesUntil > 0 && minutesUntil < minMinutesUntil) {
                    minMinutesUntil = minutesUntil;
                    nextClass = { ...c, minutesUntil };
                }
            }
        });
    }

    // If no class today, check upcoming days
    if (!nextClass) {
        for (let dayOffset = 1; dayOffset <= 7; dayOffset++) {
            const checkDay = (currentDay + dayOffset) % 7;
            const mappedDay = dayMap[checkDay];
            if (!mappedDay) continue;

            schedule.forEach(c => {
                if (c.days.includes(mappedDay)) {
                    const [startH, startM] = c.startTime.split(':').map(Number);
                    const minutesUntilMidnight = 24 * 60 - currentTime;
                    const minutesFromMidnight = (dayOffset - 1) * 24 * 60 + startH * 60 + startM;
                    const minutesUntil = minutesUntilMidnight + minutesFromMidnight;

                    if (minutesUntil < minMinutesUntil) {
                        minMinutesUntil = minutesUntil;
                        nextClass = { ...c, minutesUntil };
                    }
                }
            });

            if (nextClass) break;
        }
    }

    return nextClass;
}

function updateNextClass() {
    const nextClass = getNextClass();
    const alert = document.getElementById('next-class-alert');

    if (!nextClass) {
        alert.style.display = 'none';
        return;
    }

    alert.style.display = 'flex';
    document.getElementById('next-class-name').textContent = nextClass.name;

    const minutesUntil = nextClass.minutesUntil;
    let timeText;
    if (minutesUntil < 60) {
        timeText = `in ${minutesUntil} min`;
    } else if (minutesUntil < 24 * 60) {
        const hours = Math.floor(minutesUntil / 60);
        timeText = `in ${hours}h ${minutesUntil % 60}m`;
    } else {
        const days = Math.floor(minutesUntil / (24 * 60));
        timeText = `in ${days} day${days > 1 ? 's' : ''}`;
    }

    document.getElementById('next-class-details').textContent =
        `${nextClass.buildingCode} ${nextClass.room} • ${timeText}`;
}

function goToNextClass() {
    const nextClass = getNextClass();
    if (nextClass) {
        selectBuilding(nextClass.buildingId);
        document.getElementById('schedule-modal').classList.add('hidden');
    }
}

function locateClass(buildingId) {
    selectBuilding(buildingId);
    document.getElementById('schedule-modal').classList.add('hidden');
}

// ============ STUDY SPOT FINDER ============
function initializeStudyFinder() {
    const modal = document.getElementById('study-modal');
    const openBtn = document.getElementById('study-finder-btn');
    const closeBtn = document.getElementById('close-study-modal');
    const overlay = modal.querySelector('.modal-overlay');
    const findBtn = document.getElementById('find-study-spots');

    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        findStudySpots();
    });

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    overlay.addEventListener('click', () => modal.classList.add('hidden'));

    // Filter chip handlers
    document.querySelectorAll('#noise-filter .filter-chip, #outlets-filter .filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const parent = chip.parentElement;
            parent.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    document.querySelectorAll('#features-filter .filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
        });
    });

    findBtn.addEventListener('click', findStudySpots);
}

function findStudySpots() {
    const noiseFilter = document.querySelector('#noise-filter .filter-chip.active')?.dataset.value || 'any';
    const outletsFilter = document.querySelector('#outlets-filter .filter-chip.active')?.dataset.value || 'any';
    const featureFilters = Array.from(document.querySelectorAll('#features-filter .filter-chip.active'))
        .map(c => c.dataset.value);

    let results = [];

    Object.entries(studySpotData).forEach(([buildingId, spotInfo]) => {
        const building = buildings.find(b => b.id === parseInt(buildingId));
        if (!building) return;

        let score = 100;

        // Noise filter
        if (noiseFilter !== 'any' && spotInfo.noiseLevel !== noiseFilter) {
            score -= 30;
        }

        // Outlets filter
        if (outletsFilter !== 'any' && spotInfo.outlets !== outletsFilter) {
            score -= 20;
        }

        // Feature filters
        featureFilters.forEach(feature => {
            if (feature === '24hr') {
                if (!building.amenities?.includes('24hr')) score -= 25;
            } else if (!spotInfo[feature]) {
                score -= 15;
            }
        });

        if (score > 0) {
            results.push({
                building,
                spotInfo,
                score
            });
        }
    });

    // Sort by score
    results.sort((a, b) => b.score - a.score);

    renderStudyResults(results);
}

function renderStudyResults(results) {
    const container = document.getElementById('study-results-list');

    if (results.length === 0) {
        container.innerHTML = '<div class="no-results">No matching study spots found</div>';
        return;
    }

    container.innerHTML = results.map(r => {
        const noiseBadge = {
            silent: 'Silent',
            quiet: 'Quiet',
            moderate: 'Moderate',
            social: 'Social'
        }[r.spotInfo.noiseLevel];

        return `
            <div class="study-result-item" onclick="selectStudySpot(${r.building.id})">
                <div class="study-result-icon">
                    ${getIcon(categoryIconMap[r.building.category] || 'building', 24)}
                </div>
                <div class="study-result-info">
                    <div class="study-result-name">${r.building.name}</div>
                    <div class="study-result-meta">
                        <span>${r.building.code}</span>
                        <span>${r.spotInfo.capacity} capacity</span>
                    </div>
                    <div class="study-result-tags">
                        <span class="study-tag">${noiseBadge}</span>
                        <span class="study-tag">${r.spotInfo.outlets} outlets</span>
                        ${r.spotInfo.naturalLight ? '<span class="study-tag">Natural Light</span>' : ''}
                        ${r.spotInfo.reservable ? '<span class="study-tag">Reservable</span>' : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function selectStudySpot(buildingId) {
    selectBuilding(buildingId);
    document.getElementById('study-modal').classList.add('hidden');
}

// ============ FLOOR PLANS ============
function updateFloorPlans(buildingId) {
    const section = document.getElementById('floor-plans-section');
    const floorData = floorPlansData[buildingId];

    if (!floorData) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';

    const select = document.getElementById('floor-select');
    select.innerHTML = '<option value="">Select Floor</option>' +
        floorData.floors.map(f =>
            `<option value="${f.floor}">Floor ${f.floor} - ${f.name}</option>`
        ).join('');

    select.onchange = () => {
        const selectedFloor = select.value;
        if (!selectedFloor) {
            document.getElementById('floor-details').innerHTML = '';
            return;
        }

        const floor = floorData.floors.find(f => f.floor === selectedFloor);
        if (!floor) return;

        document.getElementById('floor-details').innerHTML = `
            <div class="floor-title">${floor.name}</div>
            <div class="floor-features">
                ${floor.features.map(f => `<span class="floor-feature-tag">${f}</span>`).join('')}
            </div>
            <div class="floor-rooms">
                ${floor.rooms.map(r => `<span class="room-tag">${r}</span>`).join('')}
            </div>
        `;
    };

    // Reset
    document.getElementById('floor-details').innerHTML = '';
}

// ============ COMMENTS SECTION ============
let comments = JSON.parse(localStorage.getItem('asumap_comments') || 'null') || { ...sampleComments };

function initializeComments() {
    const modal = document.getElementById('comment-modal');
    const closeBtn = document.getElementById('close-comment-modal');
    const overlay = modal.querySelector('.modal-overlay');
    const submitBtn = document.getElementById('submit-comment');

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    overlay.addEventListener('click', () => modal.classList.add('hidden'));

    // Star rating
    const stars = document.querySelectorAll('#star-rating .star');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const value = parseInt(star.dataset.value);
            stars.forEach(s => {
                s.classList.toggle('active', parseInt(s.dataset.value) <= value);
            });
        });

        star.addEventListener('mouseenter', () => {
            const value = parseInt(star.dataset.value);
            stars.forEach(s => {
                s.style.color = parseInt(s.dataset.value) <= value ? 'var(--gold)' : '';
            });
        });

        star.addEventListener('mouseleave', () => {
            stars.forEach(s => {
                s.style.color = s.classList.contains('active') ? 'var(--gold)' : '';
            });
        });
    });

    // Tag chips
    document.querySelectorAll('#tag-selector .tag-chip').forEach(chip => {
        chip.addEventListener('click', () => chip.classList.toggle('active'));
    });

    submitBtn.addEventListener('click', submitComment);
}

function openCommentModal() {
    document.getElementById('comment-modal').classList.remove('hidden');

    // Reset form
    document.getElementById('comment-author').value = '';
    document.getElementById('comment-text').value = '';
    document.querySelectorAll('#star-rating .star').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('#tag-selector .tag-chip').forEach(c => c.classList.remove('active'));
}

function submitComment() {
    if (!activeBuildingId) return;

    const author = document.getElementById('comment-author').value.trim() || 'Anonymous Sun Devil';
    const text = document.getElementById('comment-text').value.trim();
    const rating = document.querySelectorAll('#star-rating .star.active').length || 5;
    const tags = Array.from(document.querySelectorAll('#tag-selector .tag-chip.active'))
        .map(c => c.dataset.tag);

    if (!text) {
        alert('Please enter a comment');
        return;
    }

    const newComment = {
        id: `c${Date.now()}`,
        author,
        text,
        rating,
        date: new Date().toISOString().split('T')[0],
        helpful: 0,
        tags
    };

    if (!comments[activeBuildingId]) {
        comments[activeBuildingId] = [];
    }
    comments[activeBuildingId].unshift(newComment);

    localStorage.setItem('asumap_comments', JSON.stringify(comments));

    document.getElementById('comment-modal').classList.add('hidden');
    renderComments(activeBuildingId);
}

function renderComments(buildingId) {
    const buildingComments = comments[buildingId] || [];
    const container = document.getElementById('comments-list');
    const countBadge = document.getElementById('comments-count');

    countBadge.textContent = buildingComments.length;

    if (buildingComments.length === 0) {
        container.innerHTML = '<div class="no-comments">No tips yet. Be the first to share!</div>';
        return;
    }

    container.innerHTML = buildingComments.slice(0, 5).map(c => `
        <div class="comment-card">
            <div class="comment-header">
                <span class="comment-author">${c.author}</span>
                <span class="comment-rating">${'★'.repeat(c.rating)}${'☆'.repeat(5 - c.rating)}</span>
            </div>
            <div class="comment-text">${c.text}</div>
            <div class="comment-footer">
                <div class="comment-tags">
                    ${c.tags.map(t => `<span class="comment-tag">${t}</span>`).join('')}
                </div>
                <div class="comment-helpful" onclick="markHelpful('${buildingId}', '${c.id}')">
                    ${getIcon('thumbsUp', 14)} ${c.helpful}
                </div>
            </div>
        </div>
    `).join('');
}

function markHelpful(buildingId, commentId) {
    const buildingComments = comments[buildingId];
    if (!buildingComments) return;

    const comment = buildingComments.find(c => c.id === commentId);
    if (comment) {
        comment.helpful++;
        localStorage.setItem('asumap_comments', JSON.stringify(comments));
        renderComments(buildingId);
    }
}

// ============ UPDATE SELECT BUILDING ============
const originalSelectBuilding = selectBuilding;
selectBuilding = function(buildingId) {
    originalSelectBuilding(buildingId);

    // Update new features
    updateBusynessDisplay(buildingId);
    updateFloorPlans(buildingId);
    renderComments(buildingId);

    // Setup add comment button
    document.getElementById('add-comment-btn').onclick = openCommentModal;

    // Setup report busyness button
    document.getElementById('report-busyness-btn').onclick = openBusynessModal;
};

// ============ TOAST NOTIFICATION SYSTEM ============
function showToast(title, message, type = 'default', duration = 3000) {
    const container = document.getElementById('toast-container');

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const iconMap = {
        success: 'check',
        warning: 'activity',
        error: 'x',
        default: 'star'
    };

    toast.innerHTML = `
        <div class="toast-icon">${getIcon(iconMap[type] || 'star', 20)}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close">${getIcon('x', 16)}</button>
    `;

    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        dismissToast(toast);
    });

    // Auto dismiss
    setTimeout(() => {
        dismissToast(toast);
    }, duration);

    return toast;
}

function dismissToast(toast) {
    if (!toast || toast.classList.contains('toast-exit')) return;
    toast.classList.add('toast-exit');
    setTimeout(() => {
        toast.remove();
    }, 300);
}

// ============ RIPPLE EFFECT ============
function createRipple(event) {
    const element = event.currentTarget;

    // Remove existing ripples
    const existingRipple = element.querySelector('.ripple');
    if (existingRipple) existingRipple.remove();

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

function initializeRipples() {
    const rippleElements = document.querySelectorAll(`
        .location-btn,
        .quick-action-btn,
        .action-btn,
        .add-class-submit,
        .find-spots-btn,
        .submit-comment-btn,
        .go-to-class-btn,
        .busyness-option,
        .filter-chip,
        .tag-chip
    `);

    rippleElements.forEach(el => {
        el.addEventListener('click', createRipple);
    });
}

// ============ PANEL & MODAL HELPERS ============
function showInfoPanel() {
    document.getElementById('info-panel').classList.remove('hidden');
}

function hideInfoPanel() {
    document.getElementById('info-panel').classList.add('hidden');
}

function showModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
}

function hideModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

// ============ SMOOTH DARK MODE ============
const originalDarkModeToggle = darkModeToggle.onclick;
darkModeToggle.addEventListener('click', () => {
    document.body.classList.add('dark-mode-transitioning');
    setTimeout(() => {
        document.body.classList.remove('dark-mode-transitioning');
    }, 400);
});

// ============ MARKER BOUNCE ============
function bounceMarker(buildingId) {
    const marker = markers[buildingId];
    if (!marker) return;

    const markerElement = marker.getElement();
    if (markerElement) {
        const pin = markerElement.querySelector('.marker-pin');
        if (pin) {
            pin.classList.remove('bounce');
            // Trigger reflow
            pin.offsetHeight;
            pin.classList.add('bounce');
        }
    }
}

// ============ ENHANCED FAVORITES WITH TOAST ============
const originalFavoriteHandler = document.getElementById('favorite-btn').onclick;
document.getElementById('favorite-btn').onclick = null;
document.getElementById('favorite-btn').addEventListener('click', () => {
    if (!activeBuildingId) return;

    const building = buildings.find(b => b.id === activeBuildingId);
    const idx = favorites.indexOf(activeBuildingId);
    const btn = document.getElementById('favorite-btn');
    const icon = document.getElementById('fav-btn-icon');

    if (idx > -1) {
        favorites.splice(idx, 1);
        btn.classList.remove('active');
        icon.innerHTML = getIcon('star', 20);
        showToast('Removed from Favorites', building?.name, 'default');
    } else {
        favorites.push(activeBuildingId);
        btn.classList.add('active');
        icon.innerHTML = getIcon('starFilled', 20);
        showToast('Added to Favorites', building?.name, 'success');
    }

    localStorage.setItem('asumap_favorites', JSON.stringify(favorites));
    renderFavorites();
});

// ============ OVERRIDE MODALS FOR SMOOTH TRANSITIONS ============
// Schedule modal
document.getElementById('schedule-btn').onclick = null;
document.getElementById('schedule-btn').addEventListener('click', () => {
    showModal('schedule-modal');
    renderSchedule();
    updateNextClass();
});
document.getElementById('close-schedule-modal').onclick = () => hideModal('schedule-modal');
document.querySelector('#schedule-modal .modal-overlay').onclick = () => hideModal('schedule-modal');

// Study modal
document.getElementById('study-finder-btn').onclick = null;
document.getElementById('study-finder-btn').addEventListener('click', () => {
    showModal('study-modal');
    findStudySpots();
});
document.getElementById('close-study-modal').onclick = () => hideModal('study-modal');
document.querySelector('#study-modal .modal-overlay').onclick = () => hideModal('study-modal');

// Comment modal
document.getElementById('close-comment-modal').onclick = () => hideModal('comment-modal');
document.querySelector('#comment-modal .modal-overlay').onclick = () => hideModal('comment-modal');

// Busyness modal
document.getElementById('close-busyness-modal').onclick = () => hideModal('busyness-modal');
document.querySelector('#busyness-modal .modal-overlay').onclick = () => hideModal('busyness-modal');

// Override openCommentModal
const originalOpenCommentModal = openCommentModal;
openCommentModal = function() {
    showModal('comment-modal');
    document.getElementById('comment-author').value = '';
    document.getElementById('comment-text').value = '';
    document.querySelectorAll('#star-rating .star').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('#tag-selector .tag-chip').forEach(c => c.classList.remove('active'));
};

// Override openBusynessModal
const originalOpenBusynessModal = openBusynessModal;
openBusynessModal = function() {
    if (!activeBuildingId) return;
    const building = buildings.find(b => b.id === activeBuildingId);
    document.getElementById('report-building-name').textContent = building?.name || 'this building';
    showModal('busyness-modal');
};

// ============ ENHANCED SUBMIT WITH TOASTS ============
// Override addClass
const originalAddClass = addClass;
addClass = function() {
    const name = document.getElementById('class-name').value.trim();
    const buildingId = parseInt(document.getElementById('class-building').value);
    const room = document.getElementById('class-room').value.trim();
    const days = Array.from(document.querySelectorAll('.day-checkbox:checked')).map(cb => parseInt(cb.value));
    const startTime = document.getElementById('class-start-time').value;
    const endTime = document.getElementById('class-end-time').value;

    if (!name || !buildingId || !startTime || !endTime || days.length === 0) {
        showToast('Missing Information', 'Please fill in all fields', 'warning');
        return;
    }

    const building = buildings.find(b => b.id === buildingId);

    const newClass = {
        id: Date.now(),
        name,
        buildingId,
        buildingName: building.name,
        buildingCode: building.code,
        room,
        days,
        startTime,
        endTime
    };

    schedule.push(newClass);
    localStorage.setItem('asumap_schedule', JSON.stringify(schedule));

    // Clear form
    document.getElementById('class-name').value = '';
    document.getElementById('class-building').value = '';
    document.getElementById('class-room').value = '';
    document.querySelectorAll('.day-checkbox').forEach(cb => cb.checked = false);
    document.getElementById('class-start-time').value = '';
    document.getElementById('class-end-time').value = '';

    renderSchedule();
    updateNextClass();

    showToast('Class Added', `${name} at ${building.code}`, 'success');
};

// Override submitComment
const originalSubmitComment = submitComment;
submitComment = function() {
    if (!activeBuildingId) return;

    const author = document.getElementById('comment-author').value.trim() || 'Anonymous Sun Devil';
    const text = document.getElementById('comment-text').value.trim();
    const rating = document.querySelectorAll('#star-rating .star.active').length || 5;
    const tags = Array.from(document.querySelectorAll('#tag-selector .tag-chip.active'))
        .map(c => c.dataset.tag);

    if (!text) {
        showToast('Missing Comment', 'Please enter your tip', 'warning');
        return;
    }

    const newComment = {
        id: `c${Date.now()}`,
        author,
        text,
        rating,
        date: new Date().toISOString().split('T')[0],
        helpful: 0,
        tags
    };

    if (!comments[activeBuildingId]) {
        comments[activeBuildingId] = [];
    }
    comments[activeBuildingId].unshift(newComment);

    localStorage.setItem('asumap_comments', JSON.stringify(comments));

    hideModal('comment-modal');
    renderComments(activeBuildingId);

    showToast('Tip Submitted', 'Thanks for helping other students!', 'success');
};

// Override submitBusynessReport
const originalSubmitBusynessReport = submitBusynessReport;
submitBusynessReport = function(level) {
    if (!activeBuildingId) return;

    const report = {
        level,
        timestamp: Date.now(),
        reporter: 'student'
    };

    if (!busynessReports[activeBuildingId]) {
        busynessReports[activeBuildingId] = [];
    }

    busynessReports[activeBuildingId].unshift(report);

    if (busynessReports[activeBuildingId].length > 20) {
        busynessReports[activeBuildingId] = busynessReports[activeBuildingId].slice(0, 20);
    }

    localStorage.setItem('asumap_busyness', JSON.stringify(busynessReports));
    updateBusynessDisplay(activeBuildingId);

    const levelLabel = busynessLabels[level]?.label || 'Unknown';
    showToast('Report Submitted', `Marked as "${levelLabel}"`, 'success');
};

// ============ ENHANCED SELECT BUILDING WITH ANIMATIONS ============
const enhancedSelectBuilding = selectBuilding;
selectBuilding = function(buildingId) {
    enhancedSelectBuilding(buildingId);

    // Bounce the marker
    setTimeout(() => bounceMarker(buildingId), 100);

    // Show panel with animation
    showInfoPanel();
};

// Override close panel
document.getElementById('close-panel').onclick = null;
document.getElementById('close-panel').addEventListener('click', () => {
    hideInfoPanel();

    if (activeMarker && activeBuildingId) {
        const building = buildings.find(b => b.id === activeBuildingId);
        if (building) {
            activeMarker.setIcon(createMarkerIcon(building.category, false));
        }
        activeMarker = null;
        activeBuildingId = null;
    }

    document.querySelectorAll('.building-item').forEach(item => {
        item.classList.remove('active');
    });
});

// ============ INITIALIZE NEW FEATURES ============
initializeNewIcons();
initializeSchedule();
initializeStudyFinder();
initializeComments();
initializeBusynessReporting();
initializeRipples();

// Re-initialize ripples when building list updates
const originalRenderBuildingList = renderBuildingList;
renderBuildingList = function(buildingsToShow) {
    originalRenderBuildingList(buildingsToShow);

    // Add ripples to new building items
    document.querySelectorAll('.building-item').forEach(el => {
        el.addEventListener('click', createRipple);
    });
};

// ============ MOBILE NAVIGATION ============
function initializeMobileNav() {
    const sidebar = document.getElementById('sidebar');
    const infoPanel = document.getElementById('info-panel');
    const mobileNavBtns = document.querySelectorAll('.mobile-nav-btn');
    const searchInput = document.getElementById('search');

    // Check if mobile
    const isMobile = () => window.innerWidth <= 900;

    // Mobile view state
    let currentMobileView = 'map';

    function setMobileView(view) {
        if (!isMobile()) return;

        currentMobileView = view;

        // Update nav buttons
        mobileNavBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        // Handle views
        switch(view) {
            case 'map':
                sidebar.classList.remove('mobile-visible');
                break;
            case 'list':
                sidebar.classList.add('mobile-visible');
                // Scroll to building list
                setTimeout(() => {
                    const buildingList = document.querySelector('.building-list');
                    if (buildingList) {
                        buildingList.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }, 100);
                break;
            case 'search':
                sidebar.classList.add('mobile-visible');
                // Focus search input
                setTimeout(() => {
                    searchInput.focus();
                    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
                break;
        }
    }

    // Add click handlers to mobile nav buttons
    mobileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setMobileView(btn.dataset.view);
        });
    });

    // Close sidebar when clicking on a building (on mobile)
    const originalSelectBuilding = selectBuilding;
    selectBuilding = function(buildingId) {
        originalSelectBuilding(buildingId);

        if (isMobile()) {
            // Switch to map view and close sidebar
            sidebar.classList.remove('mobile-visible');
            mobileNavBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === 'map');
            });
            currentMobileView = 'map';
        }
    };

    // Handle info panel close - ensure mobile nav state is correct
    const closePanel = document.getElementById('close-panel');
    const originalCloseHandler = closePanel.onclick;
    closePanel.addEventListener('click', () => {
        if (isMobile()) {
            // Keep on map view
            mobileNavBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === 'map');
            });
        }
    });

    // Swipe down to close sidebar on mobile
    let touchStartY = 0;
    let touchStartTime = 0;

    sidebar.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
    }, { passive: true });

    sidebar.addEventListener('touchmove', (e) => {
        if (!isMobile()) return;

        const touchY = e.touches[0].clientY;
        const deltaY = touchY - touchStartY;
        const deltaTime = Date.now() - touchStartTime;

        // Fast swipe down
        if (deltaY > 50 && deltaTime < 300) {
            sidebar.classList.remove('mobile-visible');
            mobileNavBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === 'map');
            });
            currentMobileView = 'map';
        }
    }, { passive: true });

    // Handle window resize
    let wasDesktop = !isMobile();
    window.addEventListener('resize', () => {
        const isNowMobile = isMobile();

        if (wasDesktop && isNowMobile) {
            // Switched to mobile - reset sidebar state
            sidebar.classList.remove('mobile-visible');
            mobileNavBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.view === 'map');
            });
        } else if (!wasDesktop && !isNowMobile) {
            // Switched to desktop - ensure sidebar is visible
            sidebar.classList.remove('mobile-visible');
            sidebar.classList.remove('collapsed');
        }

        wasDesktop = !isNowMobile;

        // Invalidate map size
        setTimeout(() => map.invalidateSize(), 100);
    });

    // Initialize on load
    if (isMobile()) {
        sidebar.classList.remove('collapsed');
    }
}

// ============ MOBILE INFO PANEL SWIPE ============
function initializeMobileInfoPanelSwipe() {
    const infoPanel = document.getElementById('info-panel');
    let touchStartY = 0;
    let touchStartTime = 0;

    infoPanel.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
    }, { passive: true });

    infoPanel.addEventListener('touchmove', (e) => {
        if (window.innerWidth > 900) return;

        const touchY = e.touches[0].clientY;
        const deltaY = touchY - touchStartY;
        const deltaTime = Date.now() - touchStartTime;

        // Fast swipe down to close
        if (deltaY > 80 && deltaTime < 400) {
            hideInfoPanel();

            if (activeMarker && activeBuildingId) {
                const building = buildings.find(b => b.id === activeBuildingId);
                if (building) {
                    activeMarker.setIcon(createMarkerIcon(building.category, false));
                }
                activeMarker = null;
                activeBuildingId = null;
            }

            document.querySelectorAll('.building-item').forEach(item => {
                item.classList.remove('active');
            });
        }
    }, { passive: true });
}

// ============ MOBILE MODAL IMPROVEMENTS ============
function initializeMobileModals() {
    // Close modals on overlay click (better for mobile)
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            overlay.closest('.modal').classList.add('hidden');
        });
    });

    // Handle back button / escape on mobile
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
                modal.classList.add('hidden');
            });
        }
    });
}

// Initialize mobile features
initializeMobileNav();
initializeMobileInfoPanelSwipe();
initializeMobileModals();

console.log('ASU Map loaded!');
console.log(`${buildings.length} buildings ready`);
console.log('Features: Schedule, Study Finder, Floor Plans, Comments');
console.log('UI: Toasts, Ripples, Smooth Transitions, Marker Bounce, Mobile Nav');
