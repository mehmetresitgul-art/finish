import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const NavLink: React.FC<{ to: string; children: React.ReactNode; mobile?: boolean }> = ({ to, children, mobile = false }) => (
    <Link
      to={to}
      className={`${
        mobile
          ? 'block px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200'
          : 'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105'
      } ${
        isActive(to)
          ? 'bg-white/60 text-blue-700 shadow-sm backdrop-blur-sm'
          : 'text-gray-700 hover:text-blue-600 hover:bg-white/40'
      }`}
      onClick={() => mobile && setIsMobileMenuOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="bg-white/70 backdrop-blur-md border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group relative z-10">
              <img
                src="/takazade (2).png"
                alt="Takazade Logo"
                className="h-12 w-auto group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              <NavLink to="/">Ana Sayfa</NavLink>
              <NavLink to="/browse">Yetenek Takası</NavLink>
              {user && <NavLink to="/dashboard">Profil</NavLink>}
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <div className="relative group">
                    <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/50 transition-colors duration-200">
                      {user.avatar ? (
                        <img src={user.avatar} alt="Profile" className="h-8 w-8 rounded-full object-cover ring-2 ring-white/50" />
                      ) : (
                        <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center ring-2 ring-white/50">
                          <User className="h-4 w-4 text-white" />
                        </div>
                      )}
                      <span className="hidden sm:block text-sm font-medium text-gray-800">
                        {user.name}
                      </span>
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white/80 backdrop-blur-md rounded-xl shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-white/20">
                      <Link to="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-white/60 transition-colors duration-200">
                        Profilim
                      </Link>
                      <hr className="my-1 border-gray-200/50" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50/60 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Çıkış Yap</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Giriş Yap
                </Link>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-white/50 transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/20 py-4 animate-slide-in bg-white/50 backdrop-blur-sm">
            <nav className="space-y-2">
              <NavLink to="/" mobile>Ana Sayfa</NavLink>
              <NavLink to="/browse" mobile>Yetenek Takası</NavLink>
              {user && <NavLink to="/dashboard" mobile>Profil</NavLink>}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;