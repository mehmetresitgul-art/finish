import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { User, Mail, MapPin, Star, Award, Calendar, CreditCard as Edit3, Plus, Camera, Save, X, Shuffle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSkills } from '../hooks/useSkills';

const ProfilePage: React.FC = () => {
  const { user, profile, updateProfile } = useAuth();
  const { skills } = useSkills();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: profile?.name || '',
    email: user?.email || '',
    bio: profile?.bio || '',
    location: profile?.location || '',
    phone: profile?.phone || '',
    website: profile?.website || ''
  });

  const userSkills = skills.filter(skill => skill.user_id === user?.id);
  const offeredSkills = userSkills.filter(skill => skill.is_offered);
  const wantedSkills = userSkills.filter(skill => skill.is_wanted);

  useEffect(() => {
    if (profile) {
      setEditForm({
        name: profile.name || '',
        email: user?.email || '',
        bio: profile.bio || '',
        location: profile.location || '',
        phone: profile.phone || '',
        website: profile.website || ''
      });
    }
  }, [profile, user]);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleSave = async () => {
    try {
      await updateProfile({
        name: editForm.name,
        bio: editForm.bio,
        location: editForm.location,
        phone: editForm.phone,
        website: editForm.website
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleCancel = () => {
    setEditForm({
      name: profile?.name || '',
      email: user.email,
      bio: profile?.bio || '',
      location: profile?.location || '',
      phone: profile?.phone || '',
      website: profile?.website || ''
    });
    setIsEditing(false);
  };

  const recentExchanges = [
    {
      id: 1,
      title: 'Logo Tasarımı ↔ İngilizce Dersi',
      partner: 'Ahmet Yılmaz',
      date: '2024-01-15',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2',
      rating: 5,
      mySkill: 'Logo Tasarımı',
      partnerSkill: 'İngilizce Dersi'
    },
    {
      id: 2,
      title: 'Web Tasarımı ↔ Fotoğrafçılık',
      partner: 'Zeynep Kaya',
      date: '2024-01-10',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2',
      rating: 5,
      mySkill: 'Web Tasarımı',
      partnerSkill: 'Fotoğrafçılık'
    },
    {
      id: 3,
      title: 'Grafik Tasarım ↔ Oyun Koçluğu',
      partner: 'Mehmet Demir',
      date: '2024-01-08',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=2',
      rating: 4,
      mySkill: 'Grafik Tasarım',
      partnerSkill: 'Oyun Koçluğu'
    }
  ];

  const achievements = [
    { title: 'İlk Takas', description: 'İlk yetenek takasını başarıyla tamamladın', earned: true },
    { title: 'Mükemmel Puan', description: '5 yıldız ortalamasını korudun', earned: true },
    { title: 'Aktif Öğrenci', description: 'Sürekli yeni yetenekler öğreniyorsun', earned: true },
    { title: 'Topluluk Favorisi', description: '10+ kişiden 5 yıldız aldın', earned: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          {/* Cover Photo */}
          <div className="h-48 bg-primary-500 relative">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          </div>

          {/* Profile Info */}
          <div className="relative px-8 pb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-16 mb-6">
              <div className="relative">
                {user.avatar ? (
                  <img src={user.avatar} alt="Profile" className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg" />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-white bg-secondary-500 flex items-center justify-center shadow-lg">
                    <User className="h-16 w-16 text-white" />
                  </div>
                )}
                <button className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow duration-200">
                  <Camera className="h-4 w-4 text-gray-600" />
                </button>
              </div>

              <div className="flex-1 sm:ml-6 mt-4 sm:mt-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{profile?.name || user.email}</h1>
                    <p className="text-gray-600 mt-1">{offeredSkills.map(s => s.name).join(' • ')}</p>
                    <div className="flex items-center mt-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{profile?.location || 'Konum belirtilmemiş'}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{profile?.rating || 0}</div>
                      <div className="text-xs text-gray-600">Puan</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{profile?.completed_exchanges || 0}</div>
                      <div className="text-xs text-gray-600">Takas</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">{userSkills.length}</div>
                      <div className="text-xs text-gray-600">Yetenek</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center mt-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(profile?.rating || 0) ? 'fill-current' : ''}`} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({profile?.rating || 0}/5.0 - 47 değerlendirme)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors duration-200"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Profili Düzenle</span>
                </button>
              ) : (
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <X className="h-4 w-4" />
                    <span>İptal</span>
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors duration-200"
                  >
                    <Save className="h-4 w-4" />
                    <span>Kaydet</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Hakkında</h2>
              {isEditing ? (
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Kendinizi tanıtın..."
                />
              ) : (
                <p className="text-gray-600 leading-relaxed">{editForm.bio}</p>
              )}
            </div>

            {/* Skills Sections */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Offered Skills */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Sunduğum Yetenekler</h2>
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                    <Plus className="h-4 w-4 mr-1" />
                    Ekle
                  </button>
                </div>
                <div className="space-y-3">
                  {offeredSkills.map((skill, index) => (
                    <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <span className="font-medium text-green-800">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wanted Skills */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Öğrenmek İstediklerim</h2>
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
                    <Plus className="h-4 w-4 mr-1" />
                    Ekle
                  </button>
                </div>
                <div className="space-y-3">
                  {wantedSkills.map((skill, index) => (
                    <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <span className="font-medium text-blue-800">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Exchanges */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Son Takaslar</h2>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Tümünü Gör
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {recentExchanges.map(exchange => (
                  <div key={exchange.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300">
                    <img src={exchange.image} alt={exchange.title} className="w-full h-40 object-cover" />
                    <div className="p-4">
                      <div className="flex items-center justify-center mb-2">
                        <span className="text-sm font-medium text-green-700 bg-green-100 px-2 py-1 rounded">
                          {exchange.mySkill}
                        </span>
                        <Shuffle className="h-4 w-4 text-gray-400 mx-2" />
                        <span className="text-sm font-medium text-blue-700 bg-blue-100 px-2 py-1 rounded">
                          {exchange.partnerSkill}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Partner: {exchange.partner}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="flex text-yellow-400 mr-1">
                            {[...Array(exchange.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </div>
                          <span className="text-xs text-gray-600">({exchange.rating}/5)</span>
                        </div>
                        <span className="text-xs text-gray-500">{new Date(exchange.date).toLocaleDateString('tr-TR')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">İletişim Bilgileri</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-600">E-posta</div>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                        className="border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                    ) : (
                      <div className="font-medium text-gray-900">{editForm.email}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-600">Konum</div>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                        className="border border-gray-300 rounded px-2 py-1 text-sm"
                      />
                    ) : (
                      <div className="font-medium text-gray-900">{editForm.location}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-600">Üyelik</div>
                    <div className="font-medium text-gray-900">Ocak 2024</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Başarılar</h2>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className={`flex items-start space-x-3 p-3 rounded-lg ${achievement.earned ? 'bg-green-50' : 'bg-gray-50'}`}>
                    <Award className={`h-5 w-5 mt-0.5 ${achievement.earned ? 'text-green-600' : 'text-gray-400'}`} />
                    <div className="flex-1">
                      <div className={`font-medium ${achievement.earned ? 'text-green-900' : 'text-gray-600'}`}>
                        {achievement.title}
                      </div>
                      <div className={`text-sm ${achievement.earned ? 'text-green-700' : 'text-gray-500'}`}>
                        {achievement.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">İstatistikler</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Yanıt Süresi</span>
                  <span className="font-medium text-gray-900">2 saat</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Başarılı Takas</span>
                  <span className="font-medium text-gray-900">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tekrar Partner</span>
                  <span className="font-medium text-gray-900">75%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bu Ay Aktif</span>
                  <span className="font-medium text-green-600">✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;