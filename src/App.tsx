import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from './supabaseClient'
import { Phone, Mail, MapPin, Menu as MenuIcon, X, Utensils, Coffee, CakeSlice } from 'lucide-react'
import logo from './assets/logo.png'

// Image mapping for local assets
import rachtaImg from './assets/food/rachta.png'
import ksksiImg from './assets/food/ksksi.png'
import mthoumImg from './assets/food/mthoum.png'
import baklavaImg from './assets/food/baklava.png'

const imageMap: Record<string, string> = {
  'Rachta': rachtaImg,
  'Ksksi': ksksiImg,
  'Mthoum': mthoumImg,
  'Baklava': baklavaImg
}

interface MenuItem {
  id: string
  name: string
  category: 'Food' | 'Drink' | 'Sweet'
  description: string
  price: number
}

function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [activeTab, setActiveTab] = useState<'Food' | 'Drink' | 'Sweet'>('Food')
  const [isNavOpen, setIsNavOpen] = useState(false)

  useEffect(() => {
    fetchMenu()
  }, [])

  async function fetchMenu() {
    const { data, error } = await supabase
      .from('menu')
      .select('*')
      .order('name')
    
    if (error) console.error('Error fetching menu:', error)
    else setMenuItems(data || [])
  }

  const filteredItems = menuItems.filter(item => item.category === activeTab)

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav style={{ background: 'var(--primary)', color: 'white', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src={logo} alt="Thala Logo" style={{ height: '50px', width: 'auto' }} />
            <h1 style={{ fontSize: '1.5rem', letterSpacing: '2px', fontWeight: 700 }}>THALA</h1>
          </div>
          
          <div className="desktop-nav" style={{ display: 'flex', gap: '2rem' }}>
            <a href="#hero" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Accueil</a>
            <a href="#menu" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Menu</a>
            <a href="#contact" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Contact</a>
          </div>

          <div className="mobile-toggle" onClick={() => setIsNavOpen(!isNavOpen)} style={{ cursor: 'pointer', display: 'none' }}>
            {isNavOpen ? <X /> : <MenuIcon />}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" style={{ 
        height: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        textAlign: 'center',
        background: `linear-gradient(rgba(27, 77, 62, 0.8), rgba(27, 77, 62, 0.8)), url('https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=1600')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white'
      }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="container"
        >
          <h2 style={{ fontSize: '4rem', marginBottom: '1rem' }}>L'Art du Couscous à Paris</h2>
          <p style={{ fontSize: '1.5rem', maxWidth: '800px', margin: '0 auto 2rem', opacity: 0.9 }}>
            Découvrez les saveurs authentiques de l'Algérie au cœur du 19ème arrondissement. Une cuisine traditionnelle, élégante et généreuse.
          </p>
          <a href="#menu" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Explorer le Menu</a>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section id="menu" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Notre Carte</h2>
            <div style={{ width: '80px', height: '4px', background: 'var(--accent)', margin: '0 auto' }}></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
            {(['Food', 'Sweet', 'Drink'] as const).map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{ 
                  padding: '0.8rem 2rem', 
                  border: `2px solid ${activeTab === tab ? 'var(--primary)' : '#eee'}`,
                  background: activeTab === tab ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab ? 'white' : 'var(--text)',
                  borderRadius: '30px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: '0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                {tab === 'Food' && <Utensils size={18} />}
                {tab === 'Drink' && <Coffee size={18} />}
                {tab === 'Sweet' && <CakeSlice size={18} />}
                {tab === 'Food' ? 'Plats' : tab === 'Sweet' ? 'Pâtisseries' : 'Boissons'}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}
          >
            <AnimatePresence mode='popLayout'>
              {filteredItems.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="elegant-border"
                  style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                >
                  {imageMap[item.name] && (
                    <div style={{ overflow: 'hidden', margin: '-2rem -2rem 1.5rem', height: '200px' }}>
                      <img src={imageMap[item.name]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.4rem' }}>{item.name}</h3>
                    <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem' }}>{item.price.toFixed(2)}€</span>
                  </div>
                  <p style={{ color: '#555', fontSize: '0.95rem', flexGrow: 1 }}>{item.description}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ background: 'var(--primary)', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Nous Rendre Visite</h2>
              <p style={{ opacity: 0.8, marginBottom: '2rem', fontSize: '1.1rem' }}>
                Rejoignez-nous pour une expérience culinaire inoubliable dans le 19ème arrondissement de Paris.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <MapPin style={{ color: 'var(--accent)' }} />
                  <span>Paris 19ème, France</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Phone style={{ color: 'var(--accent)' }} />
                  <span>+33 1 00 00 00 00</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Mail style={{ color: 'var(--accent)' }} />
                  <span>contact@thala-restau.fr</span>
                </div>
              </div>
            </div>
            
            <div style={{ background: 'white', padding: '3rem', borderRadius: '4px', color: 'var(--text)' }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '1rem' }}>Réservez une table</h3>
              <p style={{ marginBottom: '2rem', color: '#666' }}>Laissez-nous vos coordonnées et nous vous recontacterons.</p>
              <input type="text" placeholder="Votre Nom" style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', border: '1px solid #ddd' }} />
              <input type="email" placeholder="Votre Email" style={{ width: '100%', padding: '0.8rem', marginBottom: '1rem', border: '1px solid #ddd' }} />
              <button className="btn-primary" style={{ width: '100%' }}>Envoyer</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#111', color: 'white', padding: '3rem 0', textAlign: 'center' }}>
        <div className="container">
          <img src={logo} alt="Thala" style={{ height: '40px', marginBottom: '1rem' }} />
          <p style={{ opacity: 0.5 }}>© 2026 Thala Restaurant. Tous droits réservés.</p>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          h2 { font-size: 2.5rem !important; }
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </div>
  )
}

export default App