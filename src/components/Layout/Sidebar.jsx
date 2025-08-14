import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Sidebar Toggle Button */}
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 bg-[#006400] text-white fixed top-4 left-4 rounded-lg z-50">
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Sidebar Content */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-[#006400] text-white transition-transform ${isOpen ? "translate-x-0" : "-translate-x-full"} shadow-lg`}>
        <div className="p-6 text-xl font-bold">🇵🇰 Pakistan Tourism</div>
        
        <ul className="space-y-4 text-lg p-4">
          <li><Link to="/" className="block hover:text-[#FFD700]" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/destinations" className="block hover:text-[#FFD700]" onClick={() => setIsOpen(false)}>Destinations</Link></li>
          <li><Link to="/tours" className="block hover:text-[#FFD700]" onClick={() => setIsOpen(false)}>Tours</Link></li>
          <li><Link to="/about" className="block hover:text-[#FFD700]" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/contact" className="block hover:text-[#FFD700]" onClick={() => setIsOpen(false)}>Contact</Link></li>
        </ul>

        {/* CTA Button */}
        <div className="p-4">
          <Link to="/book" className="bg-[#FFD700] text-[#006400] px-4 py-2 block text-center rounded-lg font-semibold hover:bg-white transition">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
