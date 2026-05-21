import { motion } from 'framer-motion';
import { Camera, Focus } from 'lucide-react';

const gallery = [
  {
    id: 1,
    title: "Reflections in Neon",
    category: "Cyberpunk Street",
    src: "/photo_cyberpunk.png",
    meta: "ISO 800 | 35mm | f/1.8 | 1/120s",
    gridSpan: "md:col-span-8 md:row-span-1"
  },
  {
    id: 2,
    title: "Structural Monolith",
    category: "Minimal Architecture",
    src: "/photo_architecture.png",
    meta: "ISO 100 | 50mm | f/4.0 | 1/500s",
    gridSpan: "md:col-span-4 md:row-span-1"
  },
  {
    id: 3,
    title: "Cosmic Aurora Lines",
    category: "Astrophotography",
    src: "/photo_landscape.png",
    meta: "ISO 1600 | 18mm | f/2.8 | 15s",
    gridSpan: "md:col-span-4 md:row-span-1"
  },
  {
    id: 4,
    title: "Cyber Highway Ribbon",
    category: "Long Exposure",
    src: "/photo_lighttrails.png",
    meta: "ISO 200 | 24mm | f/8.0 | 30s",
    gridSpan: "md:col-span-8 md:row-span-1"
  }
];

export default function Photography() {
  return (
    <section
      id="photography"
      className="relative py-24 select-none"
    >
      <div className="w-full max-w-5xl px-6 mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1 text-cyan-400 font-mono text-xs tracking-wider uppercase">
            <Camera className="w-3.5 h-3.5" />
            <span>06 // VISUAL CAPTURES</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Cinematic Photography Gallery
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {gallery.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`${item.gridSpan} relative rounded-2xl overflow-hidden glass-panel border border-white/5 group shadow-xl h-72 cursor-pointer`}
            >
              {/* Photo Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

              {/* Hover Metadata (Slide up) */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-left z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  
                  {/* Category */}
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                    {item.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-white font-mono text-sm md:text-base font-bold mb-2">
                    {item.title}
                  </h3>

                  {/* Metadata line */}
                  <div className="flex items-center text-[10px] font-mono text-purple-400/90 pt-2 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Focus className="w-3 h-3 mr-1.5" />
                    <span>{item.meta}</span>
                  </div>

                </div>
              </div>

              {/* Visual Frame Accents */}
              <div className="absolute inset-4 border border-white/0 group-hover:border-white/5 rounded-lg pointer-events-none transition-all duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
