import { useState } from 'react';
import { districts, getStadiumsByDistrict } from './data/districts';
import { Stadium } from './types';

function App() {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const stadiums = selectedDistrict ? getStadiumsByDistrict(selectedDistrict) : [];

  const filteredStadiums = stadiums
    .filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-asc': return a.pricePerHour - b.pricePerHour;
        case 'price-desc': return b.pricePerHour - a.pricePerHour;
        case 'capacity': return b.capacity - a.capacity;
        default: return b.rating - a.rating;
      }
    });

  const handleReserve = (stadium: Stadium) => {
    alert(`${stadium.name} üçün rezervasiya (Firebase inteqrasiyasından sonra aktiv olacaq)`);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <a href="/" className="logo">
            <div className="logo-icon">A</div>
            <span>ArenaGo</span>
          </a>
          <nav className="nav">
            <a href="/" className="nav-link active">Ana Səhifə</a>
            <a href="/stadiums" className="nav-link">Stadionlar</a>
            <a href="/about" className="nav-link">Haqqımızda</a>
            <a href="/contact" className="nav-link">Əlaqə</a>
          </nav>
          <div className="header-buttons">
            <button className="btn btn-ghost">Daxil ol</button>
            <button className="btn btn-primary">Qeydiyyat</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Bakının Ən Yaxşı Stadionlarını Kəşf Edin</h1>
          <p>
            ArenaGo ilə istədiyiniz rayonda, istədiyiniz vaxtda stadion rezerv edin.
            Futbol həyəcanı bir kliklə sizinlədir!
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-white btn-lg"
              onClick={() => document.getElementById('districts')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Stadionları Gör
            </button>
            <button className="btn btn-outline btn-lg">Daha Çox</button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">⚽</div>
              <div className="stat-value">19</div>
              <div className="stat-label">Stadion</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📍</div>
              <div className="stat-value">12</div>
              <div className="stat-label">Rayon</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-value">1000+</div>
              <div className="stat-label">Rezervasiya</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-value">500+</div>
              <div className="stat-label">İstifadəçi</div>
            </div>
          </div>
        </div>
      </section>

      {/* Districts */}
      <section id="districts" className="districts-section">
        <div className="container">
          <h2 className="section-title">Rayon seçin</h2>
          <p className="section-subtitle">Bakının 12 rayonu arasından seçim edərək stadionları görün</p>

          <div className="districts-grid">
            {districts.map(district => {
              const count = getStadiumsByDistrict(district.id).length;
              return (
                <div
                  key={district.id}
                  className={`district-card ${selectedDistrict === district.id ? 'selected' : ''}`}
                  onClick={() => setSelectedDistrict(district.id)}
                >
                  <div className="district-header">
                    <div className="district-name">
                      <span>📍</span>
                      <span>{district.name}</span>
                    </div>
                    <span className="district-badge">{count} stadion</span>
                  </div>
                  <div className="district-desc">{district.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stadiums */}
      {selectedDistrict && (
        <section className="stadiums-section">
          <div className="container">
            <div className="stadiums-header">
              <h2 className="section-title">
                {districts.find(d => d.id === selectedDistrict)?.name} rayonundakı stadionlar
              </h2>
              <p className="section-subtitle">{stadiums.length} stadion tapıldı</p>

              <div className="stadiums-filters">
                <input
                  type="text"
                  className="search-input"
                  placeholder="🔍 Stadion axtar..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="rating">Reytinqə görə</option>
                  <option value="price-asc">Qiymət: Aşağıdan yuxarı</option>
                  <option value="price-desc">Qiymət: Yuxarıdan aşağı</option>
                  <option value="capacity">Tutuma görə</option>
                </select>
              </div>
            </div>

            <div className="stadiums-grid">
              {filteredStadiums.map(stadium => (
                <div key={stadium.id} className="stadium-card">
                  <div className="stadium-image">
                    <img src={stadium.image} alt={stadium.name} />
                    <div className={`stadium-badge ${stadium.isAvailable ? 'available' : 'unavailable'}`}>
                      {stadium.isAvailable ? 'Mövcuddur' : 'Dolu'}
                    </div>
                    <div className="stadium-rating">
                      ⭐ {stadium.rating}
                    </div>
                  </div>
                  <div className="stadium-content">
                    <h3 className="stadium-name">{stadium.name}</h3>
                    <div className="stadium-address">📍 {stadium.address}</div>
                    <div className="stadium-info">
                      <span>👥 {stadium.capacity} nəfər</span>
                      <span>🕐 {stadium.workingHours.open} - {stadium.workingHours.close}</span>
                    </div>
                    <div className="stadium-amenities">
                      {stadium.amenities.slice(0, 3).map((amenity, i) => (
                        <span key={i} className="amenity-badge">{amenity}</span>
                      ))}
                      {stadium.amenities.length > 3 && (
                        <span className="amenity-badge">+{stadium.amenities.length - 3}</span>
                      )}
                    </div>
                    <div className="stadium-footer">
                      <div className="stadium-price">
                        {stadium.pricePerHour} ₼ <span>/ saat</span>
                      </div>
                      <button
                        className="btn btn-primary"
                        disabled={!stadium.isAvailable}
                        onClick={() => handleReserve(stadium)}
                      >
                        Rezerv et
                      </button>
                    </div>
                    <div className="stadium-contact">
                      📞 {stadium.contactPhone}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Hazırsınız?</h2>
          <p>İndi qeydiyyatdan keçin və Bakının ən yaxşı stadionlarında oyun keyfi yaşayın!</p>
          <button className="btn btn-white btn-lg">Qeydiyyatdan Keç</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">
                <div className="logo-icon">A</div>
                <span style={{ color: 'white' }}>ArenaGo</span>
              </div>
              <p>
                Bakının ən yaxşı stadionlarını kəşf edin və asanlıqla rezervasiya edin.
                Futbol həyəcanı bir kliklə sizinlədir!
              </p>
            </div>
            <div>
              <h4 className="footer-title">Keçidlər</h4>
              <div className="footer-links">
                <a href="/">Ana Səhifə</a>
                <a href="/stadiums">Stadionlar</a>
                <a href="/about">Haqqımızda</a>
                <a href="/contact">Əlaqə</a>
              </div>
            </div>
            <div>
              <h4 className="footer-title">Dəstək</h4>
              <div className="footer-links">
                <a href="#">FAQ</a>
                <a href="#">Şərtlər</a>
                <a href="#">Gizlilik</a>
                <a href="#">Ödəniş</a>
              </div>
            </div>
            <div>
              <h4 className="footer-title">Əlaqə</h4>
              <div className="footer-links">
                <span>Bakı, Azərbaycan</span>
                <span>+994 50 123 45 67</span>
                <span>info@arenago.az</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2024 ArenaGo. Bütün hüquqlar qorunur.</span>
            <span>Made in Baku</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
