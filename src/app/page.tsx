'use client'

import Image from 'next/image'
import AfricaMap from '@/components/AfricaMap'

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        zIndex: 1000,
        padding: '12px 0'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              width: '36px', 
              height: '36px', 
              backgroundColor: '#22c55e', 
              borderRadius: '8px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'white', 
              fontWeight: 'bold',
              fontSize: '1rem'
            }}>
              CG
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937' }}>Carbon Guardian</span>
          </div>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <a href="#features" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500' }}>Solutions</a>
            <a href="#impact" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500' }}>Impact</a>
            <a href="/marketplace" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500' }}>Marketplace</a>
                <a href="/auth/login" style={{
                  backgroundColor: '#22c55e',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  fontWeight: '500',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  Get Started
                </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 25%, #bbf7d0 50%, #86efac 75%, #4ade80 100%)',
        minHeight: '100vh',
        padding: '140px 20px 100px 20px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Professional Background Pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="1.5"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.8
        }}></div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ marginBottom: '32px' }}>
            <span style={{
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              color: '#22c55e',
              padding: '12px 24px',
              borderRadius: '30px',
              fontSize: '1rem',
              fontWeight: '600',
              border: '1px solid rgba(34, 197, 94, 0.2)',
              display: 'inline-block'
            }}>
              Trusted by 500+ Organizations
            </span>
          </div>
          
          <h1 style={{ 
            fontSize: '5rem', 
            fontWeight: '800', 
            color: '#1f2937', 
            marginBottom: '32px',
            lineHeight: '1.1',
            letterSpacing: '-0.02em'
          }}>
            Transform Carbon Credits
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #22c55e 0%, #0ea5e9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Into Real Impact
            </span>
          </h1>
          
          <p style={{ 
            fontSize: '1.5rem', 
            color: '#6b7280', 
            marginBottom: '48px',
            maxWidth: '900px',
            margin: '0 auto 48px auto',
            lineHeight: '1.6',
            fontWeight: '400'
          }}>
            The world&apos;s most transparent carbon credit marketplace. 
            Connect African communities with global buyers through blockchain-verified environmental impact.
          </p>
          
              <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '80px' }}>
                <a href="/guardian-indexer" style={{
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
                  color: 'white',
                  padding: '20px 40px',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 8px 25px rgba(14, 165, 233, 0.4)',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  View Guardian
                </a>
                <a href="/marketplace" style={{
                  backgroundColor: 'transparent',
                  color: '#22c55e',
                  padding: '20px 40px',
                  borderRadius: '12px',
                  border: '2px solid #22c55e',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  Explore Marketplace
                </a>
              </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ 
        backgroundColor: 'white', 
        padding: '100px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: '#1f2937', 
            marginBottom: '24px' 
          }}>
            How It Works
          </h2>
          <p style={{ 
            fontSize: '1.25rem', 
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            From tree planting to carbon credit trading, we provide end-to-end solutions for environmental impact.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '40px' 
        }}>
          {/* Monitor Projects */}
          <div style={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '20px',
            padding: '0',
            textAlign: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '200px',
              backgroundImage: 'url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '60px',
                height: '60px',
                backgroundColor: 'rgba(34, 197, 94, 0.9)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="white"/>
                  <path d="M12 16L13.09 22.26L20 23L13.09 23.74L12 30L10.91 23.74L4 23L10.91 22.26L12 16Z" fill="white"/>
                </svg>
              </div>
            </div>
            <div style={{ padding: '32px' }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                color: '#1f2937', 
                marginBottom: '16px' 
              }}>
                Monitor Projects
              </h3>
              <p style={{ 
                color: '#6b7280', 
                lineHeight: '1.6',
                marginBottom: '24px'
              }}>
                Track tree growth, carbon sequestration, and project progress in real-time with IoT sensors and satellite imagery.
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ backgroundColor: '#dcfce7', color: '#22c55e', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>IoT Sensors</span>
                <span style={{ backgroundColor: '#dcfce7', color: '#22c55e', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Satellite Data</span>
                <span style={{ backgroundColor: '#dcfce7', color: '#22c55e', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Real-time</span>
              </div>
            </div>
          </div>

          {/* Mangrove Restoration */}
          <div style={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '20px',
            padding: '0',
            textAlign: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '200px',
              backgroundImage: 'url("https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '60px',
                height: '60px',
                backgroundColor: 'rgba(14, 165, 233, 0.9)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 12C3 12 6 6 12 6C18 6 21 12 21 12C21 12 18 18 12 18C6 18 3 12 3 12Z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M12 8C13.1046 8 14 8.89543 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.89543 10.8954 8 12 8Z" fill="white"/>
                </svg>
              </div>
            </div>
            <div style={{ padding: '32px' }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                color: '#1f2937', 
                marginBottom: '16px' 
              }}>
                Mangrove Restoration
              </h3>
              <p style={{ 
                color: '#6b7280', 
                lineHeight: '1.6',
                marginBottom: '24px'
              }}>
                Specialized tools for coastal ecosystem restoration and monitoring with advanced monitoring systems.
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ backgroundColor: '#e0f2fe', color: '#0ea5e9', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Coastal</span>
                <span style={{ backgroundColor: '#e0f2fe', color: '#0ea5e9', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Ecosystem</span>
                <span style={{ backgroundColor: '#e0f2fe', color: '#0ea5e9', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Monitoring</span>
              </div>
            </div>
          </div>

          {/* Blockchain Verification */}
          <div style={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '20px',
            padding: '0',
            textAlign: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '200px',
              backgroundImage: 'url("https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '60px',
                height: '60px',
                backgroundColor: 'rgba(139, 92, 246, 0.9)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px'
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7L12 12L21 7L12 2Z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M3 7L12 12L21 7" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M3 7V17L12 22L21 17V7" stroke="white" strokeWidth="2" fill="none"/>
                </svg>
              </div>
            </div>
            <div style={{ padding: '32px' }}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                fontWeight: '600', 
                color: '#1f2937', 
                marginBottom: '16px' 
              }}>
                Blockchain Verification
              </h3>
              <p style={{ 
                color: '#6b7280', 
                lineHeight: '1.6',
                marginBottom: '24px'
              }}>
                Immutable records on Hedera network ensure transparency and trust with verifiable carbon credits.
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ backgroundColor: '#f3e8ff', color: '#8b5cf6', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Hedera</span>
                <span style={{ backgroundColor: '#f3e8ff', color: '#8b5cf6', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Transparent</span>
                <span style={{ backgroundColor: '#f3e8ff', color: '#8b5cf6', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>Verifiable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" style={{ 
        backgroundColor: '#f8fafc', 
        padding: '100px 20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              marginBottom: '24px' 
            }}>
              Our Global Impact
            </h2>
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#6b7280',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Real results from communities across Africa and beyond
            </p>
          </div>

          {/* Impact Story 1 - Tree Planting */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '60px',
            marginBottom: '80px',
            flexWrap: 'wrap'
          }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <Image 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Tree planting project in Kenya"
                width={800}
                height={400}
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Reforestation in Kenya
              </h3>
              <p style={{ fontSize: '1.1rem', color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>
                Our community-led tree planting initiative in Kenya has successfully planted over 2,500 native trees, 
                creating sustainable livelihoods while capturing significant carbon dioxide from the atmosphere.
              </p>
              <div style={{ display: 'flex', gap: '32px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#22c55e' }}>2,500+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Trees Planted</div>
                </div>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0ea5e9' }}>150+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Tonnes CO₂</div>
                </div>
              </div>
              <button style={{
                backgroundColor: '#22c55e',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Learn More
              </button>
            </div>
          </div>

          {/* Impact Story 2 - Mangrove Restoration */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '60px',
            marginBottom: '80px',
            flexWrap: 'wrap-reverse'
          }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Mangrove Restoration in Senegal
              </h3>
              <p style={{ fontSize: '1.1rem', color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>
                Coastal communities in Senegal are restoring mangrove ecosystems that protect against storm surges 
                while providing habitat for marine life and storing carbon in their extensive root systems.
              </p>
              <div style={{ display: 'flex', gap: '32px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0ea5e9' }}>500+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Mangroves Planted</div>
                </div>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6' }}>75+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Tonnes CO₂</div>
                </div>
              </div>
              <button style={{
                backgroundColor: '#0ea5e9',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Learn More
              </button>
            </div>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <Image 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Mangrove restoration project in Senegal"
                width={800}
                height={400}
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              />
            </div>
          </div>

          {/* Impact Story 3 - Forest Conservation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '60px',
            marginBottom: '80px',
            flexWrap: 'wrap'
          }}>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <Image 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Forest conservation project in South Africa"
                width={800}
                height={400}
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '20px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '300px' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                Forest Conservation in South Africa
              </h3>
              <p style={{ fontSize: '1.1rem', color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>
                Protecting and restoring native forests in South Africa, creating carbon sinks while preserving 
                biodiversity and supporting local communities through sustainable forest management.
              </p>
              <div style={{ display: 'flex', gap: '32px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6' }}>1,200+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Hectares Protected</div>
                </div>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>300+</div>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Tonnes CO₂</div>
                </div>
              </div>
              <button style={{
                backgroundColor: '#8b5cf6',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Learn More
              </button>
            </div>
          </div>

          {/* Map Visualization */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            marginBottom: '60px'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937', marginBottom: '24px' }}>
              Global Impact Map
            </h3>
            <div style={{
              height: '500px',
              borderRadius: '12px',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid #e5e7eb'
            }}>
              <AfricaMap />
            </div>
            
            {/* Map Legend */}
            <div style={{
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              marginTop: '20px',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: '#22c55e', borderRadius: '50%' }}></div>
                <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Tree Planting</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: '#0ea5e9', borderRadius: '50%' }}></div>
                <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Mangrove Restoration</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: '#8b5cf6', borderRadius: '50%' }}></div>
                <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Forest Conservation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '12px', height: '12px', backgroundColor: '#f59e0b', borderRadius: '50%' }}></div>
                <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Carbon Farming</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #22c55e 0%, #0ea5e9 100%)',
        padding: '100px 20px',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: '0.3'
        }}></div>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <h2 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 'bold', 
            marginBottom: '24px',
            lineHeight: '1.1'
          }}>
            Ready to Make an Impact?
          </h2>
          <p style={{ 
            fontSize: '1.5rem', 
            marginBottom: '40px',
            opacity: '0.9',
            lineHeight: '1.6'
          }}>
            Join thousands of communities, corporates, and NGOs in creating a sustainable future 
            through transparent carbon credit trading.
          </p>
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
                <a href="/auth/register" style={{
                  backgroundColor: 'white',
                  color: '#22c55e',
                  padding: '20px 40px',
                  borderRadius: '12px',
                  border: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  Start Your Project
                </a>
                <a href="/marketplace" style={{
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '20px 40px',
                  borderRadius: '12px',
                  border: '2px solid white',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}>
                  Buy Carbon Credits
                </a>
              </div>
          
          <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap', opacity: '0.8' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>100%</div>
              <div style={{ fontSize: '0.9rem' }}>Transparent</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>24/7</div>
              <div style={{ fontSize: '0.9rem' }}>Monitoring</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Instant</div>
              <div style={{ fontSize: '0.9rem' }}>Payments</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ 
        backgroundColor: '#1f2937', 
        color: 'white', 
        padding: '80px 20px 40px 20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '40px',
            marginBottom: '40px'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#22c55e', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                  CG
                </div>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Carbon Guardian</span>
              </div>
              <p style={{ color: '#9ca3af', lineHeight: '1.6', marginBottom: '24px' }}>
                Empowering African communities through transparent carbon credit trading and blockchain technology.
              </p>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#374151', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 2H7C5.89543 2 5 2.89543 5 4V20C5 21.1046 5.89543 22 7 22H17C18.1046 22 19 21.1046 19 20V4C19 2.89543 18.1046 2 17 2Z" stroke="white" strokeWidth="2" fill="none"/>
                    <path d="M12 18H12.01" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#374151', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23 3C22.0424 3.67548 20.9821 4.19211 19.86 4.53C19.2577 3.83751 18.4573 3.34669 17.567 3.12393C16.6767 2.90116 15.7395 2.95718 14.8821 3.28445C14.0247 3.61173 13.2884 4.19439 12.773 4.95372C12.2575 5.71305 11.9877 6.61532 12 7.53V8.53C10.2426 8.57557 8.50127 8.18581 6.93101 7.39525C5.36074 6.60469 4.01032 5.43866 3 4C3 4 -1 13 8 17C5.94053 18.398 3.48716 19.0989 1 19C10 24 21 19 21 7.5C20.9991 7.22145 20.9723 6.94359 20.92 6.67C21.9406 5.66349 22.6608 4.39271 23 3V3Z" stroke="white" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#374151', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#374151', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2" fill="none"/>
                    <path d="M22 6L12 13L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px' }}>Platform</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Projects</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Marketplace</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Analytics</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>API</a>
              </div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px' }}>Resources</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Documentation</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Community</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Support</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Blog</a>
              </div>
            </div>
            
            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px' }}>Connect</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Twitter</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>LinkedIn</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>GitHub</a>
                <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Discord</a>
              </div>
            </div>
          </div>
          
          <div style={{ 
            borderTop: '1px solid #374151', 
            paddingTop: '32px', 
            textAlign: 'center',
            color: '#9ca3af'
          }}>
            <p>&copy; 2025 Carbon Guardian. Built with Hedera Guardian.</p>
          </div>
        </div>
      </footer>

    </div>
  )
}