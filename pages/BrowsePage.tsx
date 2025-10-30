import React, { useState } from 'react';
import { Search, Filter, Star, Clock, MapPin, Tag, ArrowRight, Shuffle, User, MessageCircle } from 'lucide-react';
import { useSkills } from '../hooks/useSkills';
import { useExchanges } from '../hooks/useExchanges';
import { useAuth } from '../contexts/AuthContext';

const BrowsePage: React.FC = () => {
  const { user } = useAuth();
  const { skills } = useSkills();
  const { createExchange } = useExchanges();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', name: 'Tümü', count: 156 },
    { id: 'design', name: 'Tasarım', count: 42 },
    { id: 'development', name: 'Yazılım', count: 38 },
    { id: 'language', name: 'Dil', count: 28 },
    { id: 'music', name: 'Müzik', count: 24 },
    { id: 'education', name: 'Eğitim', count: 18 },
    { id: 'sports', name: 'Spor', count: 12 },
    { id: 'other', name: 'Diğer', count: 6 }
  ];

  // Get skills from different users for browsing
  const availableSkills = skills.filter(skill => skill.user_id !== user?.id);
  const offeredSkills = availableSkills.filter(skill => skill.is_offered);
  const wantedSkills = availableSkills.filter(skill => skill.is_wanted);

  const filteredSkills = offeredSkills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (skill.description && skill.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || 
                           skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSendProposal = async (skillId: string) => {
    if (!user) {
      alert('Teklif göndermek için giriş yapmanız gerekiyor.');
      return;
    }

    try {
      // This would open a modal to select which skill to offer in exchange
      alert(`${skillId} numaralı yeteneğe teklif gönderiliyor...`);
    } catch (error) {
      console.error('Error sending proposal:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Yetenek <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Takasları</span>
          </h1>
          <p className="text-gray-600">Yeteneklerini takas edebileceğin fırsatları keşfet ve teklif gönder</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Takas Ara</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Yetenek ara..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Kategoriler</label>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-sm font-medium">{category.name}</span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Exchange Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Takas Türü</label>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'Tümü' },
                    { id: 'offering', label: 'Sunulan Yetenekler' },
                    { id: 'wanting', label: 'Aranan Yetenekler' }
                  ].map(option => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedType(option.id)}
                      className={`w-full p-3 rounded-lg text-left text-sm transition-all duration-200 ${
                        selectedType === option.id
                          ? 'bg-primary-50 text-primary-700 border border-primary-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Exchanges Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">{filteredSkills.length} yetenek fırsatı bulundu</p>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                <option>En Yeni</option>
                <option>En Popüler</option>
                <option>En Yüksek Puan</option>
                <option>Yakın Konum</option>
              </select>
            </div>

            <div className="grid gap-6">
              {filteredSkills.map(skill => (
                <div key={skill.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                  <div className="p-6">
                    {/* Skill Info */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                          <User className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Kullanıcı</div>
                          <div className="flex items-center text-sm text-gray-500">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            4.8 (12 takas)
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        İstanbul
                      </div>
                    </div>

                    {/* Skill Details */}
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                      <div className="flex items-center mb-2">
                        <div className="bg-green-500 text-white p-1 rounded mr-2">
                          <User className="h-4 w-4" />
                        </div>
                        <h3 className="font-semibold text-green-800">Sunulan Yetenek</h3>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2">{skill.name}</h4>
                      <p className="text-gray-600 text-sm mb-3">{skill.description || 'Açıklama bulunmuyor'}</p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                          {skill.category}
                        </span>
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                          Seviye: {skill.level}%
                        </span>
                      </div>
                    </div>

                    {/* Exchange Icon */}
                    <div className="flex justify-center mb-6">
                      <div className="bg-primary-500 p-3 rounded-full">
                        <Shuffle className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between border-t pt-4">
                      <div className="text-sm text-gray-500">
                        {new Date(skill.created_at).toLocaleDateString('tr-TR')} tarihinde paylaşıldı
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                          <MessageCircle className="h-4 w-4" />
                          <span>Mesaj Gönder</span>
                        </button>
                        <button 
                          onClick={() => handleSendProposal(skill.id)}
                          className="bg-secondary-500 hover:bg-secondary-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                        >
                          <span>Takas Teklifi Gönder</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200">
                Daha Fazla Göster
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowsePage;