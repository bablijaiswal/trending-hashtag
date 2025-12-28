"use client";

import {
  FaVideo,
  FaFilm,
  FaRegBookmark,
  FaYoutube,
  FaUserCircle,
  FaImage,
  FaStar,
  FaHashtag,
  FaUser,
  FaSearch,
  FaTwitter,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import Image from 'next/image'
import { useEffect } from 'react';

export default function Home() {
  useEffect(()=>{
    const carousel = document.querySelector('[data-carousel]');
    if(!carousel) return;

    const viewport = carousel.querySelector('.th-viewport') as HTMLElement | null;
    const track = carousel.querySelector('.testimonial-track') as HTMLElement | null;
    if(!viewport || !track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    if(cards.length === 0) return;

    let index = 0;
    let timer: number | null = null;
    const gap = parseInt(getComputedStyle(track).gap || '32', 10) || 32;

    // responsive visible count
    function getVisibleCount(){
      const w = window.innerWidth;
      if(w <= 760) return 1;
      if(w <= 1100) return 2;
      return 3;
    }

  let visible = getVisibleCount();
  let cardWidth = cards[0].offsetWidth;
    let centerOffset = 0;
    let maxIndex = Math.max(0, cards.length - visible);

    function computeSizes(){
      visible = getVisibleCount();
      const vp = viewport ? viewport.clientWidth : window.innerWidth;
      // calculate card width so exactly `visible` cards fit inside viewport (account for gaps)
      cardWidth = Math.floor((vp - gap * (visible - 1)) / visible);
      // apply explicit width to each card
      cards.forEach(c=>{ (c as HTMLElement).style.flex = `0 0 ${cardWidth}px`; });
      maxIndex = Math.max(0, cards.length - visible);
      const visibleTotal = cardWidth * visible + gap * (visible - 1);
      centerOffset = Math.round((vp - visibleTotal) / 2);
      if(centerOffset < 0) centerOffset = 0;
    }

    function moveTo(i: number){
      // clamp index between 0 and maxIndex
      if(i < 0) i = 0;
      if(i > maxIndex) i = 0; // wrap back to start for continuous loop
      index = i;
      const shift = index * (cardWidth + gap);
      if(track) track.style.transform = `translateX(${-(shift - centerOffset)}px)`;
    }

    function nextOne(){
      const next = index + 1;
      moveTo(next > maxIndex ? 0 : next);
    }

  function resetTimer(){ if(timer) window.clearInterval(timer); timer = window.setInterval(nextOne, 2000); }

    // initial sizes and start
    computeSizes();
  track.style.transition = 'transform 360ms cubic-bezier(.22,.9,.26,1)';
    moveTo(0);
    resetTimer();

    // Pause on hover
    const onEnter = ()=> { if(timer) window.clearInterval(timer); };
    const onLeave = ()=> resetTimer();
    carousel.addEventListener('mouseenter', onEnter);
    carousel.addEventListener('mouseleave', onLeave);

    // touch handling for swipe
    let startX: number | null = null;
    function onTouchStart(e: TouchEvent){
      startX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
      if(timer) window.clearInterval(timer);
    }
    function onTouchEnd(e: TouchEvent){
      if(startX === null) { resetTimer(); return; }
      const endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : startX;
      const dx = endX - startX;
      const threshold = 30;
      if(Math.abs(dx) > threshold){ if(dx < 0) nextOne(); else moveTo(index-1); }
      startX = null;
      resetTimer();
    }
    carousel.addEventListener('touchstart', onTouchStart as EventListener, {passive:true});
    carousel.addEventListener('touchend', onTouchEnd as EventListener, {passive:true});

    // recompute on resize
    const onResize = ()=>{ computeSizes(); moveTo(index); };
    window.addEventListener('resize', onResize);

    return ()=>{
      if(timer) window.clearInterval(timer);
      try{
        carousel.removeEventListener('mouseenter', onEnter);
        carousel.removeEventListener('mouseleave', onLeave);
        carousel.removeEventListener('touchstart', onTouchStart as EventListener);
        carousel.removeEventListener('touchend', onTouchEnd as EventListener);
        window.removeEventListener('resize', onResize);
      }catch{ }
    }
  },[]);
  return (
    <div className="th-landing-root">
      <section className="th-hero">
        <div className="th-content th-hero-inner">
          <h2 className="th-sub">Trending Hashtag: <span className="orange">Best Hashtags Generator</span></h2>

          <div className="th-search">
            <div className="th-search-pill">
              <input className="th-search-input" aria-label="search" placeholder="Explore hashtags, trends, and more...." />
              <button aria-label="search-button" className="th-search-btn"><FaSearch /></button>
            </div>
          </div>

          <p className="th-lead">
            Welcome to <strong className="orange">trendinghashtag.in</strong> the best hashtag generator for your social media posts like Instagram , X (Twitter),YouTube , Facebook. Our trending hashtags generator uses artificial intelligence (AI) to provide the best and trending hashtags for your social media posts. Weather you are posting on X (Twitter), Tiktok, Facebook, Instagram and any other platform, we provide the best hashtags.
          </p>

          <div className="th-free-download">
            <div className="th-links">Insta Reels&nbsp; Facebook Videos&nbsp; Youtube Videos&nbsp; Insta stories&nbsp; Pinterest Videos&nbsp; Reddit Videos</div>
            <button className="th-download-btn">Free Download Now ››</button>
          </div>
        </div>
      </section>

      <section className="th-tools">
        <div className="th-content th-tools-grid">
          <div className="th-tool"><span className="tool-icon"><FaVideo /></span><span className="label">Video downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaFilm /></span><span className="label">Insta Reels downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaFacebook /></span><span className="label">Facebook Reels Downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaRegBookmark /></span><span className="label">Insta Story Saver</span></div>
          <div className="th-tool"><span className="tool-icon"><FaYoutube /></span><span className="label">YouTube Shorts Downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaUserCircle /></span><span className="label">Profile Pic downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaImage /></span><span className="label">Thumbnail downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaStar /></span><span className="label">Highlights downloader</span></div>
          <div className="th-tool"><span className="tool-icon"><FaHashtag /></span><span className="label">Wedding Tags generator</span></div>
          <div className="th-tool"><span className="tool-icon"><FaUser /></span><span className="label">User Info</span></div>
        </div>
      </section>

      <section className="th-hottest">
        <div className="th-content">
          <h3 className="th-hottest-title"><span className="orange">Hottest Trending Hashtags</span> - Discover What’s Viral Worldwide!</h3>
          <p className="th-hottest-sub">Pick a Country & Unlock Hottest Trending Hashtags Now!</p>
        </div>
      </section>

      

      <section className="th-banned">
        <div className="th-content th-banned-inner">
          <h2>Remove <span className="orange">Banned Hashtags</span> - Get Safer Results with Trending Hashtag!</h2>
          <p>
            Our Banned Hashtag Remover works integrally with the Instagram hashtag generator to ensure your content is safe and secure. Powered by AI, it rapidly detects and removes banned hashtags from your Instagram posts to protect your reach. You simply have to write a word in the search icon, and it will tell you the good and banned hashtags related to it.
          </p>

          <div className="th-banned-search">
            <input placeholder="Search banned hashtags..." />
            <button className="th-process">Start Processing</button>
          </div>

          <div className="th-results">
            <h4>Results:</h4>
            <div className="th-result-card">Banned Hashtags:<div className="muted">No banned hashtags found</div></div>
            <div className="th-result-card">Good Hashtags:<div className="muted">No good hashtags found</div></div>
          </div>
        </div>
      </section>

      <section className="th-track">
        <div className="th-content">
          <h2>Track Viral Hashtags: <span className="orange">Predict What’s Next on Social Media</span></h2>
          <p>Looking for Instagram viral hashtags or YouTube viral hashtags? Our viral hashtag tool generates high-performing hashtags for all your social media needs in one place.</p>

          <div className="th-social-cards">
            <div className="card">
              <span className="social-icon"><Image src="/instagram.svg" alt="instagram" width={56} height={56} /></span>
              <h4>Instagram Hashtag Generator</h4>
              <p>Maximize Your Instagram Reach and engagement with Instagram Hashtags and enhance your...</p>
            </div>

            <div className="card">
              <span className="social-icon"><Image src="/youtube.svg" alt="youtube" width={56} height={56} /></span>
              <h4>YouTube Hashtag Generator</h4>
              <p>Boost Your YouTube Views with Viral Hashtags! Increase your YouTube video visibility and...</p>
            </div>

            <div className="card">
              <span className="social-icon"><Image src="/twitter.svg" alt="twitter" width={56} height={56} /></span>
              <h4>Twitter Hashtag Generator</h4>
              <p>Supercharge Your Tweets with Must-Use Trending & viral Twitter Hashtags. Get more...</p>
            </div>

            <div className="card">
              <span className="social-icon"><Image src="/facebook.svg" alt="facebook" width={56} height={56} /></span>
              <h4>Facebook Hashtag Generator</h4>
              <p>Boost Your Facebook Likes with best Hashtags! make your Facebook posts go viral and...</p>
            </div>
          </div>
        </div>
      </section>

      <section className="th-testimonials">
        <div className="th-content">
          <h2 className="th-section-title">Hear it from them</h2>
          <p className="th-section-sub muted">Genuine voices, real experiences</p>

          <div className="th-carousel" data-carousel>
            <div className="th-viewport">
              <div className="testimonial-track">
                {/* original testimonials restored */}
                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/kritik.svg" alt="kritik" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">&quot;As a Graphic Designer, I use this site to follow Twitter trends by location and create visuals that connect with what&rsquo;s trending &amp; viral.&quot;</p>
                    <p className="testimonial-name">Kritik Sharma</p>
                    <p className="testimonial-role">Graphic Designer</p>
                  </div>
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/priyanshu.svg" alt="priyanshu" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">&quot;I&apos;ve been using trending hashtag to check on the latest trends and get hashtag suggestions for me. It&apos;s fun using the hashtags&quot;</p>
                    <p className="testimonial-name">Priyanshu</p>
                    <p className="testimonial-role">Instagram user</p>
                  </div>
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/nup.svg" alt="nupur" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">&quot;Great tool for discovering niche hashtags quickly and easily.&quot;</p>
                    <p className="testimonial-name">Nupur</p>
                    <p className="testimonial-role">Content Creator</p>
                  </div>
                </div>

                {/* new testimonials (added) */}
                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/manish.svg" alt="manish" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">This hashtag generator has completely changed the way I plan my posts. The suggestions are relevant and have boosted my engagement significantly.</p>
                    <p className="testimonial-name">Manish</p>
                    <p className="testimonial-role">Instagram user</p>
                  </div>
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/tbt.svg" alt="tbt" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">I love the simplicity and accuracy. Finding trending hashtags feels effortless now — saves me hours every week.</p>
                    <p className="testimonial-name">TechBookTrends.com</p>
                    <p className="testimonial-role">Facebook user</p>
                  </div>
                </div>

                <div className="testimonial-card">
                  <div className="testimonial-avatar">
                    <Image src="/prad.svg" alt="praduman" width={88} height={88} />
                  </div>
                  <div className="testimonial-body">
                    <p className="testimonial-quote">A must-have tool for content creators. The hashtag suggestions are spot-on and easy to use across platforms.</p>
                    <p className="testimonial-name">Praduman</p>
                    <p className="testimonial-role">Twitter user</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="th-categories">
        <div className="th-content">
          <h2>Popular Hashtag <span className="orange">Categories</span>Trending Now</h2>
          <p>Find popular hashtags in real time to boost your reach.</p>

          <div className="th-cat-grid">
            <div className="cat-card">
              <div className="accent-bar"></div>
              <h4>Sports and Fun</h4>
              <p>Has Barcelona ever played the Europa League? Which IPL team is looking dangerous in 2025? This category of hashtags always stands one step ahead of all. Sports and fun hashtags always make a perfect duo</p>
              <div className="tags">
                <span className="tag">#FIFA</span>
                <span className="tag">#Soccer</span>
                <span className="tag">#IPL</span>
                <span className="tag">#Rugby</span>
                <span className="tag">#Volleyball</span>
                <span className="tag">#Squid</span>
              </div>
            </div>

            <div className="cat-card">
              <div className="accent-bar"></div>
              <h4>Food and Recipes</h4>
              <p>Which food is popular in the USA? How to prepare pasta recipes? The category that defines hashtags for taste, aroma, color, smell, and hunger that comes from the food and hashtags for every food recipe</p>
              <div className="tags">
                <span className="tag">#Pasta</span>
                <span className="tag">#Pizza</span>
                <span className="tag">#Hamburger</span>
                <span className="tag">#Yuzu</span>
                <span className="tag">#Steak</span>
                <span className="tag">#Sushi</span>
              </div>
            </div>

            <div className="cat-card">
              <div className="accent-bar"></div>
              <h4>Travel and Passion</h4>
              <p>Which is the most traveled city in the world? How to develop a passion for something? Impressive destinations are defined by hashtags in this category and everybody&apos;s passion for traveling or other thing can be described with these category hashtags</p>
              <div className="tags">
                <span className="tag">#Miami</span>
                <span className="tag">#Australia</span>
                <span className="tag">#Greece</span>
                <span className="tag">#Music</span>
                <span className="tag">#Travelling</span>
                <span className="tag">#Guitar</span>
              </div>
            </div>
          </div>

          <div style={{textAlign: 'right', marginTop: 12}}><a className="orange" href="#">View More &nbsp;&raquo;</a></div>
        </div>
      </section>

      <section className="th-subscribe">
        <div className="th-content">
          <h2>Get Weekly Instagram <span className="orange">Hashtags</span></h2>
          <p>Get the latest niche hashtags directly in your inbox- stay ahead, stay visible. Subscribe now to get fresh trends delivered every week.</p>
          <div className="th-subscribe-form">
            <input placeholder="Enter your email address..." aria-label="email" />
            <button className="th-subscribe-btn">Subscribe</button>
          </div>
        </div>
      </section>

      <section className="th-articles">
        <div className="th-content">
          <h2>Articles and common <span className="orange">answers</span></h2>
          <p>Your one-stop resource for common questions and helpful articles on using hashtags effectively</p>

          <div className="th-articles-list">
            <div className="th-article">Where to find Instagram hashtags? <span className="arrow">›</span></div>
            <div className="th-article">How to go viral on Instagram? <span className="arrow">›</span></div>
            <div className="th-article">Top trending hashtag strategies <span className="arrow">›</span></div>
            <div className="th-article">What is the best free hashtag generator? <span className="arrow">›</span></div>
            <div className="th-article">How to find trending hashtags on Instagram? <span className="arrow">›</span></div>
            <div className="th-article">How to find trending hashtags on Facebook? <span className="arrow">›</span></div>
            <div className="th-article">What are YouTube viral hashtags? <span className="arrow">›</span></div>
            <div className="th-article">What are trending hashtags on Instagram? <span className="arrow">›</span></div>
            <div className="th-article">How to see trending hashtags on Instagram? <span className="arrow">›</span></div>
            <div className="th-article">What are Youtube trending hashtags? <span className="arrow">›</span></div>
          </div>
        </div>
      </section>
      <footer className="th-footer dark">
        <div className="th-footer-inner th-content">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>About Us</h4>
              <p>We are your all-in-one destination to grow your social media presence. We provide AI-powered tools to enhance your online presence across different platforms like Facebook, Instagram, Twitter, and more.</p>
            </div>

            <div className="footer-col">
              <h4>Tools</h4>
              <ul>
                <li><a href="#">Instagram Video Downloader</a></li>
                <li><a href="#">YouTube Video Downloader</a></li>
                <li><a href="#">Couple Hashtag Generator</a></li>
                <li><a href="#">Wedding Hashtag Generator</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Hashtags</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Trending Hashtags</a></li>
                <li><a href="#">Banned Hashtags</a></li>
                <li><a href="#">Popular Categories</a></li>
              </ul>
            </div>

            <div className="footer-col contact-col">
              <h4>Contact Us</h4>
              <ul className="contact-list">
                <li><a href="#">Privacy Policy</a></li>
                <li>Email: <a href="mailto:info@cyberclipper.com">info@cyberclipper.com</a></li>
              </ul>
              <div className="social-icons">
                <a href="#" aria-label="twitter"><FaTwitter /></a>
                <a href="#" aria-label="instagram"><FaInstagram /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">© {new Date().getFullYear()} Trending Hashtag. Powered by CyberClipper InfoTech LLP. All rights reserved.</div>
        </div>
      </footer>

    </div>
  );
}
