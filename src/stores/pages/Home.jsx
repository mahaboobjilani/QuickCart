import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';
import { useUser } from '../context/UserContext';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const HomePage = () => {
  const {user} = useUser();
  const categories = [
    { name: 'Mobiles', path: '/mobiles', image: '/assets/Mobiles/1.jpg' },
    { name: 'Laptops', path: '/computers', image: '/assets/Computers/1.jpg' },
    { name: 'Watches', path: '/watch', image: '/assets/Watch/5.jpg' },
    { name: 'Furniture', path: '/furniture', image: '/assets/Furniture/1.jpg' },
  ];

  const bestItems =[
    { name: 'FridgeMaster Pro', price: '14,000', linkTo: '/fridge/1', image: '/assets/fridge/1.jpg' },
    { name: 'Samsung', price:'7,000', linkTo: '/tv/3', image: '/assets/TV/1.jpg' },
    { name: 'ComfortPlus', price:'3500', linkTo: '/furniture/2', image: '/assets/Furniture/5.jpg' },
  ]

  const testimonials = [
    {
      name: 'Akshay Mehra',
      review: 'QuickCart offers the best experience! Delivery was lightning fast.',
      avatar: '/assets/human-3.jpeg',
    },
    {
      name: 'Divya Singh',
      review: 'Great selection, easy checkout, and top-notch service. Love it!',
      avatar: '/assets/human-2.jpeg',
    },
    {
      name: 'Ravi Patel',
      review: 'The quality of the products is outstanding. I’ll shop again!',
      avatar: '/assets/human-1.jpeg',
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Everything You Need. Delivered Fast.</h1>
          <p>Shop the latest electronics, fashion, and home essentials all in one place.</p>
          {
            user ? (
              <Link to="/products" className="btn-primary">Shop Now</Link>
            ) : (
              <Link to="/signup" className="btn-primary">Get Started</Link>
            )
          }
        </div>
        <div className="hero-img">
          <img src="/assets/hero-banner.png" alt="QuickCart Banner" />
        </div>
      </section>

      {/* Categories */}
      <section className="section categories">
        <h2>Shop by Category</h2>
        <div className="grid categories-grid">
          {categories.map((cat,index ) => (
            <Link key={index} to={cat.path} className="category-card" >
              <img src={cat.image} alt={cat.name} />
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Placeholder */}
      <section className="section featured">
        <h2>Best Sellers</h2>
        <div className="grid featured-grid">
          {bestItems.map((i,index) => (
            <div className="product-card" key={index}>
              <img src={i.image} alt={`Product ${i}`} />
              <h4>{i.name}</h4>
              <p>₹{i.price}</p>
              <Link to={i.linkTo} className="btn-secondary">View</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section testimonials">
        <h2>What Our Users Say</h2>
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 5000 }}
          loop
          className="testimonial-swiper"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-card">
                <img src={t.avatar} alt={t.name} />
                <p>"{t.review}"</p>
                <h4>- {t.name}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Newsletter CTA */}
      <section className="cta">
        <h2>Join Our Newsletter</h2>
        <p>Be the first to hear about new deals and product drops.</p>
        {
          user ? (
            <Link to="/products" className="cta-btn">Shop Now</Link>
          ) : (
            <Link to="/signup" className="cta-btn">Sign Up Now</Link>
          )
        }
      </section>
    </div>
  );
};

export default HomePage;
