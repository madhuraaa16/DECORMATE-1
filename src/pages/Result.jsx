import { motion } from "framer-motion";
import { Compare } from "../components/ui/compare";
import Navbar from "../ui/Navbar";
import "./Result.css";

function Result() {
  return (
    <div className="results-container">
      <Navbar />
      
      {/* Main Content */}
      <main className="results-main">
        {/* Header Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="results-header"
        >
          <h1 className="results-title">
            Before & After: <span className="text-accent">Your Dream Space</span>
          </h1>
          <p className="results-subtitle">
            Drag the slider to explore before and after views of your room.
          </p>
        </motion.section>

        {/* Divider */}
        <div className="divider"></div>

        {/* Before-After Slider Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="slider-section"
        >
          <div className="slider-container">
            <div className="compare-wrapper">
              <Compare
                firstImage="/images/living-room.webp"
                secondImage="/images/hero-2.png"
                firstImageClassName="object-cover"
                secondImageClassName="object-cover"
                className="results-compare"
                slideMode="drag"
              />
            </div>
          </div>
        </motion.section>

        {/* Downloads Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="downloads-section"
        >
          <h2 className="section-title">Downloads</h2>
          <div className="download-buttons">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Download HD Images
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              Share Results
            </motion.button>
          </div>
        </motion.section>

        {/* Divider */}
        <div className="divider"></div>

        {/* Furniture Recommendations */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="furniture-section"
        >
          <h2 className="section-title">
            Want to shop this look? Scroll down to view recommended furniture and decor.
          </h2>
          
          {/* Furniture Grid */}
          <div className="furniture-grid">
            {[
              { name: "Modern Sofa", price: "₹899", desc: "Comfortable 3-seater sofa", img: "/images/modern.jpg" },
              { name: "Coffee Table", price: "₹299", desc: "Minimalist wooden table", img: "/images/bohemian.jpg" },
              { name: "Floor Lamp", price: "₹149", desc: "Adjustable standing lamp", img: "/images/minimalist.jpg" },
              { name: "Area Rug", price: "₹249", desc: "Soft wool geometric rug", img: "/images/indian room.jpg" },
              { name: "Bookshelf", price: "₹199", desc: "5-tier wooden bookshelf", img: "/images/Rustic.jpeg" },
              { name: "Accent Chair", price: "₹349", desc: "Velvet upholstered chair", img: "/images/hero-1.png" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05 }}
                className="furniture-item"
              >
                <div className="item-image">
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="item-img"
                  />
                </div>
                <div className="item-content">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.desc}</p>
                  <div className="item-footer">
                    <span className="item-price">{item.price}</span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-cart"
                    >
                      Check Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  );
}

export default Result;