import { useState, useEffect, useRef } from 'react';
import { Card, Button } from '../../../components/ui';
import { mockEvents, eventTypes } from '../../../data/mockEvents';
import styles from './Events.module.css';

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('Tất cả');
  const [visibleEvents, setVisibleEvents] = useState([]);
  const eventRefs = useRef([]);

  const filteredEvents = activeFilter === 'Tất cả'
    ? mockEvents
    : mockEvents.filter(event => event.type === activeFilter);

  const featuredEvents = mockEvents.slice(0, 2);
  const pastEvents = mockEvents.slice(4, 8);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    eventRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setVisibleEvents(filteredEvents);
    eventRefs.current = [];
  }, [activeFilter]);

  const calendarDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const calendarDates = Array.from({ length: 35 }, (_, i) => {
    const day = i - 3;
    return day > 0 && day <= 30 ? day : null;
  });
  const eventDates = [15, 22, 1, 15, 20, 10, 1, 15];

  return (
    <div className={styles.eventsPage}>
        {/* Page Hero */}
        <section className={styles.pageHero}>
          <div className={styles.heroBg}>
            <div className={styles.heroBgGradient} />
            <div className={styles.heroBgShape1} />
            <div className={styles.heroBgShape2} />
          </div>
          <div className={styles.heroContainer}>
            <span className={styles.heroTag}>
              <StarIcon />
              Sự kiện & Hoạt động
            </span>
            <h1 className={styles.heroTitle}>Sự kiện sắp tới</h1>
            <p className={styles.heroSubtitle}>
              Những sự kiện và hoạt động hấp dẫn đang chờ đón bạn
            </p>
          </div>
        </section>

        {/* Event Type Filter */}
        <section className={styles.filterSection}>
          <div className={styles.filterContainer}>
            <div className={styles.filterButtons}>
              {eventTypes.map((type) => (
                <button
                  key={type}
                  className={`${styles.filterBtn} ${activeFilter === type ? styles.filterBtnActive : ''}`}
                  onClick={() => setActiveFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Events Grid */}
        <section className={styles.eventsSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.eventsGrid}>
              {filteredEvents.map((event, index) => (
                <div
                  key={event.id}
                  ref={(el) => (eventRefs.current[index] = el)}
                  className={styles.eventCardWrapper}
                >
                  <Card className={styles.eventCard} hoverable>
                    <Card.Body>
                      <div className={styles.eventContent}>
                        <div
                          className={styles.eventDateBadge}
                          style={{ background: event.color }}
                        >
                          <span className={styles.eventDay}>{event.day}</span>
                          <span className={styles.eventMonth}>{event.month}</span>
                        </div>
                        <div className={styles.eventDetails}>
                          <span
                            className={styles.eventType}
                            style={{
                              backgroundColor: `${event.color}15`,
                              color: event.color
                            }}
                          >
                            {event.type}
                          </span>
                          <h3 className={styles.eventTitle}>{event.title}</h3>
                          <p className={styles.eventDescription}>
                            {event.description.length > 100
                              ? `${event.description.substring(0, 100)}...`
                              : event.description}
                          </p>
                          <div className={styles.eventMeta}>
                            <span className={styles.metaItem}>
                              <LocationIcon />
                              {event.location}
                            </span>
                            <span className={styles.metaItem}>
                              <ClockIcon />
                              {event.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.eventAction}>
                        <Button variant="outline" size="sm">
                          Chi tiết
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section className={styles.featuredSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>
                <StarIcon />
                Nổi bật
              </span>
              <h2 className={styles.sectionTitle}>Sự kiện nổi bật</h2>
              <p className={styles.sectionSubtitle}>
                Những sự kiện đặc biệt không thể bỏ lỡ
              </p>
            </div>
            <div className={styles.featuredGrid}>
              {featuredEvents.map((event) => (
                <Card key={event.id} className={styles.featuredCard} hoverable>
                  <Card.Body>
                    <div
                      className={styles.featuredBadge}
                      style={{ background: event.color }}
                    >
                      <StarIcon />
                      Sự kiện nổi bật
                    </div>
                    <div className={styles.featuredContent}>
                      <div
                        className={styles.featuredDateBadge}
                        style={{ background: event.color }}
                      >
                        <span className={styles.featuredDay}>{event.day}</span>
                        <span className={styles.featuredMonth}>{event.month}</span>
                      </div>
                      <div className={styles.featuredInfo}>
                        <span
                          className={styles.eventType}
                          style={{
                            backgroundColor: `${event.color}15`,
                            color: event.color
                          }}
                        >
                          {event.type}
                        </span>
                        <h3 className={styles.featuredTitle}>{event.title}</h3>
                        <p className={styles.featuredDescription}>{event.description}</p>
                        <div className={styles.featuredMeta}>
                          <span className={styles.metaItem}>
                            <LocationIcon />
                            {event.location}
                          </span>
                          <span className={styles.metaItem}>
                            <ClockIcon />
                            {event.time}
                          </span>
                        </div>
                        <div className={styles.featuredActions}>
                          <Button variant="primary" size="md">
                            Đăng ký ngay
                          </Button>
                          <Button variant="outline" size="md">
                            Chi tiết
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Calendar Preview */}
        <section className={styles.calendarSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>
                <CalendarIcon />
                Lịch sự kiện
              </span>
              <h2 className={styles.sectionTitle}>Lịch tháng 6 - 2026</h2>
            </div>
            <Card className={styles.calendarCard}>
              <Card.Body>
                <div className={styles.calendarHeader}>
                  <button className={styles.calendarNav}>
                    <ChevronLeftIcon />
                  </button>
                  <span className={styles.calendarMonth}>Tháng 6, 2026</span>
                  <button className={styles.calendarNav}>
                    <ChevronRightIcon />
                  </button>
                </div>
                <div className={styles.calendarGrid}>
                  {calendarDays.map((day) => (
                    <div key={day} className={styles.calendarDayHeader}>
                      {day}
                    </div>
                  ))}
                  {calendarDates.map((date, index) => (
                    <div
                      key={index}
                      className={`${styles.calendarDay} ${date ? '' : styles.calendarDayEmpty}`}
                    >
                      {date && (
                        <>
                          <span className={styles.calendarDateNumber}>{date}</span>
                          {eventDates.includes(date) && (
                            <span
                              className={styles.calendarEventDot}
                              style={{
                                background: mockEvents[eventDates.indexOf(date)]?.color
                              }}
                            />
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <div className={styles.calendarLegend}>
                  <span className={styles.legendTitle}>Sự kiện trong tháng:</span>
                  {mockEvents.slice(0, 4).map((event) => (
                    <div key={event.id} className={styles.legendItem}>
                      <span
                        className={styles.legendDot}
                        style={{ background: event.color }}
                      />
                      <span className={styles.legendText}>
                        {event.day}/{event.month} - {event.title}
                      </span>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </div>
        </section>

        {/* Past Events */}
        <section className={styles.pastEventsSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTag}>
                <ClockIcon />
                Đã diễn ra
              </span>
              <h2 className={styles.sectionTitle}>Sự kiện đã qua</h2>
              <p className={styles.sectionSubtitle}>
                Những khoảnh khắc đáng nhớ từ các sự kiện trước đây
              </p>
            </div>
            <div className={styles.pastEventsGrid}>
              {pastEvents.map((event) => (
                <Card key={event.id} className={styles.pastEventCard} hoverable>
                  <Card.Body>
                    <div
                      className={styles.pastEventDateBadge}
                      style={{ background: event.color }}
                    >
                      <span className={styles.pastEventDay}>{event.day}</span>
                      <span className={styles.pastEventMonth}>{event.month}</span>
                    </div>
                    <div className={styles.pastEventInfo}>
                      <span
                        className={styles.eventType}
                        style={{
                          backgroundColor: `${event.color}15`,
                          color: event.color
                        }}
                      >
                        {event.type}
                      </span>
                      <h4 className={styles.pastEventTitle}>{event.title}</h4>
                      <span className={styles.pastEventLocation}>
                        <LocationIcon />
                        {event.location}
                      </span>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaBg}>
            <div className={styles.ctaBg1} />
            <div className={styles.ctaBg2} />
          </div>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Đăng ký tham gia sự kiện</h2>
            <p className={styles.ctaDescription}>
              Đăng ký tài khoản để nhận thông báo về các sự kiện sắp tới và đăng ký tham gia dễ dàng.
            </p>
            <div className={styles.ctaActions}>
              <a href="/register" className={styles.ctaBtnPrimary}>
                Đăng ký ngay
              </a>
              <a href="/contact" className={styles.ctaBtnSecondary}>
                Liên hệ tư vấn
              </a>
            </div>
          </div>
        </section>
      </div>
  );
};

export default Events;
