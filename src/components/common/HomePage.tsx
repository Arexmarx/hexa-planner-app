import React from 'react';
import styles from '../../app/styles/HomePage.module.css';

const HomePage: React.FC = () => {
  const bestDealsData = [
    {
      id: 1,
      name: 'Đà Nẵng',
      trips: '2 chuyến',
      image: '/images/da-nang.jpg'
    },
    {
      id: 2,
      name: 'Đà Lạt',
      trips: '1 chuyến',
      image: '/images/da-lat.jpg'
    },
    {
      id: 3,
      name: 'Phú Quốc',
      trips: '1 chuyến',
      image: '/images/phu-quoc.jpg'
    },
    {
      id: 4,
      name: 'Cao Bằng',
      trips: '3 chuyến',
      image: '/images/cao-bang.jpg'
    },
    {
      id: 5,
      name: 'Sa Pa',
      trips: '2 chuyến',
      image: '/images/sapa.jpg'
    }
  ];

  const idealDestinations = [
    { id: 1, name: 'Đà Lạt', image: '/images/dalat-card.jpg' },
    { id: 2, name: 'Đà Nẵng', image: '/images/danang-card.jpg' },
    { id: 3, name: 'Sa Pa', image: '/images/sapa-card.jpg' },
    { id: 4, name: 'Phú Quý', image: '/images/phu-quy.jpg' },
    { id: 5, name: 'Phú Quốc', image: '/images/phuquoc-card.jpg' },
    { id: 6, name: 'Hà Nội', image: '/images/hanoi-card.jpg' }
  ];

  const famousPlaces = [
    {
      id: 1,
      name: 'Đà Lạt',
      duration: '3 ngày 2 đêm',
      people: '2 người',
      price: '5.000.000 VND',
      image: '/images/dalat-famous.jpg'
    },
    {
      id: 2,
      name: 'Vũng Tàu',
      duration: '1 ngày 1 đêm',
      people: '2 người',
      price: '2.500.000 VND',
      image: '/images/vungtau-famous.jpg'
    },
    {
      id: 3,
      name: 'Phan Thiết',
      duration: '4 ngày 3 đêm',
      people: '3 người',
      price: '4.000.000 VND',
      image: '/images/phanthiet-famous.jpg'
    }
  ];

  const referenceItineraries = [
    {
      id: 1,
      title: 'Lịch trình đi Đà Lạt',
      date: 'Tháng 4, 2024',
      description: 'Đây là lịch trình nhóm chúng tôi tạo đi Đà Lạt trong 3 ngày 3 đêm với Ai, lịch trình khá đầy đủ chi tiết và thú vị nên tôi ôn chia sẻ nó đến với mọi người để cùng trai nghiệm.',
      image: '/images/dalat-itinerary.jpg'
    },
    {
      id: 2,
      title: 'Lịch trình đi Phan Thiết',
      date: 'Tháng 7, 2024',
      description: 'Chuyến đi phải thử cùng với lịch trình này. Đây đủ chi tiết và mọi thứ, chi cam thì là mẹ ngày.',
      image: '/images/phanthiet-itinerary.jpg'
    },
    {
      id: 3,
      title: 'Lịch trình du lịch Phú Quốc',
      date: 'Tháng 10, 2024',
      description: 'Thật là một lịch trình đầy đủ, chúng tôi khuyến cáo bạn có thể tao nên 1 lịch trình như vậy với Ai. Thật đáng trải nghiệm.',
      image: '/images/phuquoc-itinerary.jpg'
    },
    {
      id: 4,
      title: 'Lịch trình du lịch Cao Bằng',
      date: 'Tháng 8, 2024',
      description: 'Lịch trình thú vị về du lịch cao bang bao gồm tất cả lịch sử và hoạt động của dòng bào dan tộc miền núi.',
      image: '/images/caobang-itinerary.jpg'
    }
  ];

  const memoryImages = [
    '/images/memory1.jpg',
    '/images/memory2.jpg',
    '/images/memory3.jpg',
    '/images/memory4.jpg'
  ];

  return (
    <div className={styles.homePage}>

      
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>
              Du Lịch<br/>
              <span className={styles.highlight}>THÔNG MINH</span><br/>
              Lịch Trình<br/>
              <span className={styles.highlight}>HOÀN HẢO</span>
            </h1>
            <p className={styles.heroDescription}>
              Chúng tôi rất muốn giúp bạn thực hiện ước mơ du lịch của mình,
              để bắt đầu một cuộc sống mới. Hãy thực hiện những bước
              đầu tiên để biến ước mơ của bạn thành hiện thực.
            </p>
            <button className={styles.ctaButton}>
              Bắt Đầu Ngay
            </button>
          </div>
          <div className={styles.heroImages}>
            <div className={styles.imageGrid}>
              <img src="/images/hero1.jpg" alt="Destination 1" className={styles.heroImg1} />
              <img src="/images/hero2.jpg" alt="Destination 2" className={styles.heroImg2} />
              <img src="/images/hero3.jpg" alt="Destination 3" className={styles.heroImg3} />
              <img src="/images/hero4.jpg" alt="Destination 4" className={styles.heroImg4} />
              <img src="/images/hero5.jpg" alt="Destination 5" className={styles.heroImg5} />
            </div>
          </div>
        </div>
      </section>

      {/* Best Deals Section */}
      <section className={styles.bestDealsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.subtitle}>Tìm điểm đến lý tưởng của bạn</p>
            <h2 className={styles.sectionTitle}>Ưu Đãi Tốt Nhất Tháng Này</h2>
          </div>
          <div className={styles.dealsGrid}>
            {bestDealsData.map((deal, index) => (
              <div key={deal.id} className={`${styles.dealCard} ${index === 0 ? styles.featured : ''}`}>
                <img src={deal.image} alt={deal.name} />
                <div className={styles.dealOverlay}>
                  <h3>{deal.name}</h3>
                  <p>{deal.trips}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Destinations Section */}
      <section className={styles.idealDestinationsSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Địa Điểm Lý Tưởng</h2>
          <div className={styles.destinationsGrid}>
            {idealDestinations.map((destination) => (
              <div key={destination.id} className={styles.destinationCard}>
                <img src={destination.image} alt={destination.name} />
                <h3>{destination.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Famous Places Section */}
      <section className={styles.famousPlacesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Địa Danh Nổi Tiếng</h2>
          <div className={styles.famousGrid}>
            {famousPlaces.map((place) => (
              <div key={place.id} className={styles.famousCard}>
                <img src={place.image} alt={place.name} />
                <div className={styles.famousContent}>
                  <h3>{place.name}</h3>
                  <p>{place.duration}</p>
                  <p>{place.people}</p>
                  <p className={styles.price}>{place.price}</p>
                  <button className={styles.viewButton}>Xem thêm</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Itineraries Section */}
      <section className={styles.itinerariesSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Lịch trình tham khảo</h2>
          <div className={styles.itinerariesGrid}>
            {referenceItineraries.map((itinerary) => (
              <div key={itinerary.id} className={styles.itineraryCard}>
                <img src={itinerary.image} alt={itinerary.title} />
                <div className={styles.itineraryContent}>
                  <span className={styles.date}>{itinerary.date}</span>
                  <h3>{itinerary.title}</h3>
                  <p>{itinerary.description}</p>
                  <button className={styles.viewButton}>Xem thêm</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memory Section */}
      <section className={styles.memorySection}>
        <div className={styles.container}>
          <p className={styles.memorySubtitle}>Tạo nên những kỉ niệm cùng chúng tôi</p>
          <div className={styles.memoryImages}>
            {memoryImages.map((image, index) => (
              <img key={index} src={image} alt={`Memory ${index + 1}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;