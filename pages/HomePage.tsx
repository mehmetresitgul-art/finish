import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Users, 
  TrendingUp, 
  Shield, 
  Star, 
  Shuffle, 
  RefreshCw,
  CheckCircle,
  Play
} from 'lucide-react';

const HomePage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Shuffle className="h-8 w-8" />,
      title: "Yetenek Takası",
      description: "Yeteneklerini başkalarıyla takas et, karşılıklı öğren ve gelişim sağla"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Topluluk Odaklı",
      description: "Benzer ilgi alanlarına sahip kişilerle bağlantı kur ve birlikte büyü"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Güvenli Platform",
      description: "Doğrulanmış kullanıcılar ve güvenilir puanlama sistemi"
    },
    {
      icon: <RefreshCw className="h-8 w-8" />,
      title: "Sürekli Öğrenme",
      description: "Her takas ile yeni bir yetenek öğren, mevcut becerilerini geliştir"
    }
  ];

  const stats = [
    { number: "15K+", label: "Aktif Kullanıcı" },
    { number: "50K+", label: "Başarılı Takas" },
    { number: "4.9", label: "Ortalama Puan" },
    { number: "200+", label: "Farklı Yetenek" }
  ];

  const testimonials = [
    {
      name: "Elif Kaya",
      role: "Grafik Tasarımcı",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      text: "Takazade sayesinde tasarım yeteneklerimi İngilizce dersleriyle takas ettim. Hem yeni dil öğrendim hem de portfolyomu geliştirdim!"
    },
    {
      name: "Mehmet Öz",
      role: "Web Developer",
      avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      text: "Kodlama bilgimi müzik prodüksiyonu dersleriyle takas ettim. Şimdi hem yazılımcıyım hem de müzik yapıyorum. Harika bir deneyim!"
    },
    {
      name: "Zeynep Aydın",
      role: "İçerik Editörü",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      text: "Burada sadece yetenek takas etmiyorsunuz, aynı zamanda harika arkadaşlıklar kuruyorsunuz. Topluluk gerçekten muhteşem!"
    }
  ];

  const skillExamples = [
    { offered: "Web Tasarım", wanted: "İngilizce Dersi" },
    { offered: "Fotoğrafçılık", wanted: "Oyun Koçluğu" },
    { offered: "Müzik Prodüksiyonu", wanted: "Grafik Tasarım" },
    { offered: "Yazılım Geliştirme", wanted: "Video Editleme" }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pt-20 pb-32">
        {/* Subtle Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-200 to-transparent rounded-full blur-3xl opacity-30 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-indigo-200 to-transparent rounded-full blur-3xl opacity-30 animate-float animate-delay-300"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8">
                <span className="text-primary-500">Yeteneklerini</span>
                <br />
                <span className="text-gray-800">Takas Et,</span>
                <br />
                <span className="text-gray-800">Birlikte Büyü</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
                Para değil, yetenek odaklı takas platformu. Bildiğin bir konuyu öğret, 
                öğrenmek istediğin bir konuyu al. Birlikte büyüyelim, birlikte gelişelim.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/auth"
                  className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 hover-lift"
                >
                  <span>Hemen Başla</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/browse"
                  className="border-2 border-secondary-500 text-secondary-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-secondary-50 transition-all duration-300 flex items-center space-x-2"
                >
                  <Play className="h-5 w-5" />
                  <span>Takasları Keşfet</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-500">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>100% Güvenli</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-secondary-500" />
                  <span>Doğrulanmış Kullanıcılar</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span>4.9/5 Puan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-4xl lg:text-5xl font-bold text-primary-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Exchange Examples */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nasıl <span className="text-primary-500">Çalışır?</span>
            </h2>
            <p className="text-xl text-gray-600">İşte bazı popüler takas örnekleri</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillExamples.map((example, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group hover-lift animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-center">
                  <div className="bg-primary-50 p-4 rounded-xl mb-4">
                    <p className="font-semibold text-gray-900">{example.offered}</p>
                  </div>
                  <div className="flex justify-center mb-4">
                    <div className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                      <Shuffle className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <div className="bg-secondary-50 p-4 rounded-xl">
                    <p className="font-semibold text-gray-900">{example.wanted}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Neden <span className="text-primary-500">Takazade?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Yeteneklerin buluştuğu, öğrenmenin parayla değil, paylaşımla gerçekleştiği platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-8 rounded-2xl hover:shadow-lg transition-all duration-300 group hover-lift animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-500 rounded-2xl mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Adım Adım <span className="text-primary-500">Takas</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="text-center group animate-fade-in-up">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Yeteneklerini Ekle</h3>
              <p className="text-gray-600">Sunabileceğin ve öğrenmek istediğin yetenekleri profilinde belirt</p>
            </div>

            <div className="text-center group animate-fade-in-up animate-delay-200">
              <div className="w-16 h-16 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shuffle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Takas Teklifi Gönder</h3>
              <p className="text-gray-600">Uygun eşleşmeleri bul ve takas teklifin gönder</p>
            </div>

            <div className="text-center group animate-fade-in-up animate-delay-400">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Öğren ve Öğret</h3>
              <p className="text-gray-600">Takas kabul edilince öğrenmeye başla ve yeteneklerini paylaş</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Kullanıcılarımız <span className="text-primary-500">Diyor ki</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover-lift animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="flex items-center mb-6">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-bold text-white mb-6">
              Yetenek Takasına Hazır mısın?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Bugün başla, yarın yeni bir yetenek öğrenmeye başla. Binlerce kişi gibi sen de Takazade topluluğuna katıl.
            </p>
            <Link
              to="/auth"
              className="bg-white text-secondary-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2 hover-lift"
            >
              <span>Ücretsiz Hesap Oluştur</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;