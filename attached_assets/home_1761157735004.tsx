import { useEffect, useState } from "react";
import { Link } from "wouter";
import desktopVideo from "@assets/desktop_1749847825128.mp4";
import mobileVideo from "@assets/mobile_1749847825129.mp4";
import video1 from "@assets/video1_1749847862969.mp4";
import video2 from "@assets/video2_1749847862969.mp4";
import video3 from "@assets/video3_1749847862970.mp4";
import heroImage from "@assets/hero_1749847652174.png";
import aboutUsImage from "@assets/aboutus_1749847652178.png";
import aramcoImage from "@assets/aramco_1749847652178.png";
import ppeImage from "@assets/image_1749850133705.png";
import facialImage from "@assets/Facial Image_1749847730359.png";
import fleetImage from "@assets/fleet_1749847730360.png";
import ipadImage from "@assets/iPad Pro (Landscape)_1749847652175.png";
import beforeImage from "@assets/Jux_Before_1750672402451.png";
import afterImage from "@assets/Jux_After_1750672402450.png";


export default function Home() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchStart = () => setIsDragging(true);
  const handleTouchEnd = () => setIsDragging(false);

  useEffect(() => {
    // Mobile menu functionality
    (window as any).toggleMenu = () => {
      const menu = document.querySelector('.mobile-nav');
      menu?.classList.remove("active-nav");
      menu?.classList.add("active");
    };

    (window as any).toggleClose = () => {
      const menu = document.querySelector(".mobile-nav");
      menu?.classList.remove("active");
      menu?.classList.add("active-nav");
    };

    (window as any).tryProduct = () => {
      alert("Redirecting to product trial page...");
    };

    // Video modal functionality
    let currentVideoIndex = 0;
    let videos: NodeListOf<HTMLVideoElement>;

    (window as any).openModal = () => {
      const modal = document.getElementById('videoModal');
      if (modal) {
        modal.style.display = 'block';
        videos = document.querySelectorAll('.demo-video');
        currentVideoIndex = 0;
        playVideo(currentVideoIndex);
      }
    };

    (window as any).closeModal = () => {
      const modal = document.getElementById('videoModal');
      if (modal) {
        modal.style.display = 'none';
        videos?.forEach(video => {
          video.pause();
          video.currentTime = 0;
        });
      }
    };

    const playVideo = (index: number) => {
      videos?.forEach((video, i) => {
        video.classList.add('hidden');
        video.pause();
        if (i === index) {
          video.classList.remove('hidden');
          video.play();
        }
      });
    };

    (window as any).nextVideo = () => {
      if (!videos || videos.length === 0) return;
      currentVideoIndex = (currentVideoIndex + 1) % videos.length;
      playVideo(currentVideoIndex);
    };

    (window as any).prevVideo = () => {
      if (!videos || videos.length === 0) return;
      currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
      playVideo(currentVideoIndex);
    };
  }, []);

  return (
    <main className="text-center">
      <section id="hero" className="fade fade-right">
            <div className="hero-text-container">
              <h1 className="headText" style={{ textAlign: 'center' }}>
                Transforming Workplace Safety with AI Solutions
              </h1>
              <p className="hero-content-p">
                Transforming Workplace Safety with AI Solutions. At Accurates AI,
                we redefine safety with intelligent tools that monitor, detect,
                and enhance compliance in real time.
              </p>
              <div className="btn-hero">
                <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'}>
                  Know More
                  <i className="fa-solid fa-arrow-right"></i>
                </button>
                <button
                  className="button-style2 watchDemo-margin"
                  onClick={() => (window as any).openModal()}
                >
                  Watch Demo
                </button>
              </div>
            </div>
            <video
              id="hero-video-mobile"
              className="imageHeroSec"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={mobileVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Modal Popup */}
            <div id="videoModal" className="modal">
              <div className="modal-content">
                <span className="close" onClick={() => (window as any).closeModal()}>&times;</span>
                <div className="slider-container">
                  <video controls className="demo-video" id="video1">
                    <source src={video1} type="video/mp4" />
                  </video>
                  <video controls className="demo-video hidden" id="video2">
                    <source src={video2} type="video/mp4" />
                  </video>
                  <video controls className="demo-video hidden" id="video3">
                    <source src={video3} type="video/mp4" />
                  </video>
                </div>
                <div className="slider-controls">
                  <button onClick={() => (window as any).prevVideo()}>⟨</button>
                  <button onClick={() => (window as any).nextVideo()}>⟩</button>
                </div>
              </div>
            </div>
          </section>
      <section className="regular">
        <div className="content" style={{ paddingLeft: '0', marginLeft: '0', maxWidth: '100%' }}>
          <h1 className="font-style2 about-heading" style={{ 
            fontSize: '3.5rem', 
            fontWeight: '900', 
            color: '#000', 
            textAlign: 'left',
            marginLeft: '0',
            paddingLeft: '0',
            marginBottom: '2rem'
          }}>
            ABOUT<br />
            ACCURATES AI
          </h1>
          <p className="accurates-content-p" style={{ textAlign: 'left', marginLeft: '0', paddingLeft: '0' }}>
            Accurates AI is a leader in AI-driven safety solutions,
            empowering industries to prevent risks and ensure compliance.
            Our innovative technology enables smarter, safer workplaces.
          </p>

          <div className="btn-container" style={{ textAlign: 'left', marginLeft: '0', paddingLeft: '0' }}>
            <a href="/about" style={{ textDecoration: 'none' }}>
              <button className="button-style4">
                More about us
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </a>
          </div>
        </div>
      </section>
      <section className="regular invert">
        <div className="image fade fade-right">
          <img src={ppeImage} alt="PPE Detection" />
        </div>
        <div className="content">
          <h2>PPE Detection</h2>
          <p>
            Our system identifies missing helmets, masks, and other protective
            gear, helping you maintain compliance and protect workers.
          </p>
          <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'}>
            Know More <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
      <section className="regular">
        <div className="image fade fade-left">
          <img src={facialImage} alt="Facial Recognition" />
        </div>
        <div className="content">
          <h2>Facial Recognition</h2>
          <p>
            Ensure workplace security with facial recognition technology that
            tracks access and attendance seamlessly.
          </p>
          <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'}>
            Know More <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
      <section className="regular invert">
        <div className="image fade fade-right">
          <img src={fleetImage} alt="Fleet Management" />
        </div>
        <div className="content">
          <h2>Fleet Management</h2>
          <p>
            Monitor and manage on-site vehicles to improve safety and
            operational efficiency.
          </p>
          <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'}>
            Know More <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </section>
      <section id="product-sec" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '2rem 0',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div className="content" style={{ maxWidth: '600px' }}>
          <h2 className="font-style2 text-center" style={{ 
            fontSize: '3rem', 
            marginBottom: '1.5rem',
            color: '#1a202c',
            textAlign: 'center'
          }}>
            Try our Product for{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #0052cc, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              FREE
            </span>
          </h2>
          <p className="font-style3" style={{
            fontSize: '1.2rem',
            lineHeight: '1.8',
            color: '#64748b',
            marginBottom: '1.25rem'
          }}>
            Experience a 14-day trial of our AI-powered workplace safety
            solutions, designed for seamless construction monitoring.
          </p>
          <div className="btn-row" style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'} style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              Know More
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="button-style2" onClick={() => (window as any).openModal()} style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* See AI Safety in Action Section with Before/After Slider */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '3rem 1rem',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto',
        backgroundColor: 'white'
      }}>
        {/* Before/After Slider */}
        <div 
          className="before-after-slider"
          style={{
            position: 'relative',
            marginBottom: '3rem',
            overflow: 'hidden',
            borderRadius: '20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            width: '100%',
            maxWidth: '1200px'
          }}
          onMouseMove={handleMouseMove}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Before Image (Base Layer - Always Visible) */}
          <img
            src={beforeImage}
            alt="Construction Site Before AI Monitoring"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              userSelect: 'none',
              imageRendering: 'high-quality'
            }}
            draggable={false}
          />
          
          {/* After Image (Overlay - Revealed by Dragging) */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
          }}>
            <img 
              src={afterImage} 
              alt="Construction Site After AI Monitoring" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                userSelect: 'none',
                imageRendering: 'high-quality',
                display: 'block'
              }}
              draggable={false}
            />
          </div>
          
          {/* Vertical Divider Line */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: `${sliderPosition}%`,
            width: '2px',
            height: '100%',
            backgroundColor: 'white',
            transform: 'translateX(-50%)',
            cursor: 'ew-resize',
            boxShadow: '0 0 6px rgba(0,0,0,0.3)',
            zIndex: 5
          }} />
          
          {/* Draggable Handle */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: `${sliderPosition}%`,
            transform: 'translate(-50%, -50%)',
            width: '40px',
            height: '40px',
            backgroundColor: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            border: '2px solid white',
            cursor: 'ew-resize',
            zIndex: 10
          }}>
            <div style={{
              width: '12px',
              height: '12px',
              backgroundColor: '#237d98',
              borderRadius: '50%'
            }} />
          </div>
          
          {/* Bottom Center Labels */}
          <div 
            className="slider-labels"
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: 'rgba(0,0,0,0.7)',
              padding: '10px 20px',
              borderRadius: '20px',
              backdropFilter: 'blur(8px)',
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}>
              &lt; BEFORE
            </span>
            <div 
              className="label-circle"
              style={{
                width: '30px',
                height: '30px',
                backgroundColor: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <div 
                className="label-dot"
                style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#237d98',
                  borderRadius: '50%'
                }} 
              />
            </div>
            <span style={{
              color: 'white',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}>
              AFTER AI &gt;
            </span>
          </div>
        </div>

        <div className="content" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            color: '#1a202c'
          }}>
            See AI Safety in Action
          </h2>
          <p style={{
            fontSize: '1.2rem',
            lineHeight: '1.8',
            color: '#64748b',
            marginBottom: '1rem'
          }}>
            Experience how our AI technology transforms workplace safety monitoring with real-time detection and intelligent zone management.
          </p>
        </div>
      </section>

      {/* Try our Product for FREE Section */}
      <section id="product-sec" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '2rem 0',
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div className="content" style={{ maxWidth: '600px' }}>
          <h2 className="font-style2 text-center" style={{ 
            fontSize: '3rem', 
            marginBottom: '1.5rem',
            color: '#1a202c',
            textAlign: 'center'
          }}>
            Try our Product for{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #0052cc, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              FREE
            </span>
          </h2>
          <p className="font-style3" style={{
            fontSize: '1.2rem',
            lineHeight: '1.8',
            color: '#64748b',
            marginBottom: '1.25rem'
          }}>
            Experience a 14-day trial of our AI-powered workplace safety
            solutions, designed for seamless construction monitoring.
          </p>
          <div className="btn-row" style={{
            display: 'flex',
            gap: '1.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button className="button-style1" onClick={() => window.location.href = '/product/safety-ai'} style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              Know More
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="button-style2" onClick={() => (window as any).openModal()} style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              borderRadius: '50px'
            }}>
              Watch Demo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}