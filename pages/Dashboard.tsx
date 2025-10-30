import React, { useState } from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Star, 
  Plus, 
  Eye,
  MessageCircle,
  Shuffle,
  Calendar,
  Users,
  Award,
  Target,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSkills } from '../hooks/useSkills';
import { useExchanges } from '../hooks/useExchanges';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const { skills } = useSkills();
  const { exchanges } = useExchanges();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Profil erişimi için giriş yapmanız gerekiyor.</p>
      </div>
    );
  }

  const offeredSkills = skills.filter(skill => skill.is_offered && skill.user_id === user.id);
  const wantedSkills = skills.filter(skill => skill.is_wanted && skill.user_id === user.id);
  const userExchanges = exchanges.filter(exchange => 
    exchange.requester_id === user.id || exchange.provider_id === user.id
  );

  const stats = [
    {
      label: 'Toplam Takas',
      value: profile?.completed_exchanges || 0,
      change: '+3',
      icon: <Shuffle className="h-6 w-6" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Aktif Teklifler',
      value: userExchanges.filter(e => e.status === 'pending').length,
      change: '+2',
      icon: <Clock className="h-6 w-6" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Ortalama Puan',
      value: profile?.rating || 0,
      change: '+0.2',
      icon: <Star className="h-6 w-6" />,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      label: 'Yeni Mesajlar',
      value: '3',
      change: '+1',
      icon: <MessageCircle className="h-6 w-6" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const recentExchanges = [
    {
      id: 1,
      title: 'Logo Tasarımı ↔ İngilizce Dersi',
      status: 'completed',
      partner: 'Ahmet Yılmaz',
      date: '2024-01-15',
      mySkill: 'Logo Tasarımı',
      partnerSkill: 'İngilizce Dersi',
      rating: 5
    },
    {
      id: 2,
      title: 'Web Tasarımı ↔ Fotoğrafçılık',
      status: 'in_progress',
      partner: 'Zeynep Kaya',
      date: '2024-01-14',
      mySkill: 'Web Tasarımı',
      partnerSkill: 'Fotoğrafçılık',
      progress: 60
    },
    {
      id: 3,
      title: 'Grafik Tasarım ↔ Oyun Koçluğu',
      status: 'pending',
      partner: 'Mehmet Demir',
      date: '2024-01-13',
      mySkill: 'Grafik Tasarım',
      partnerSkill: 'Oyun Koçluğu'
    }
  ];

  const pendingProposals = [
    {
      id: 1,
      from: 'Elif Kaya',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      offering: 'Almanca Dersi',
      wanting: 'Web Tasarım',
      message: 'Merhaba! Web tasarım konusunda yardımına ihtiyacım var. Karşılığında Almanca dersi verebilirim.',
      date: '2024-01-16'
    },
    {
      id: 2,
      from: 'Can Özkan',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
      offering: 'Video Editleme',
      wanting: 'Fotoğrafçılık',
      message: 'Fotoğrafçılık konusunda deneyimli olduğunu gördüm. Video editleme karşılığında ders alabilir miyim?',
      date: '2024-01-15'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Tamamlandı';
      case 'in_progress': return 'Devam Ediyor';
      case 'pending': return 'Beklemede';
      default: return 'Bilinmiyor';
    }
  };

  const handleAcceptProposal = (proposalId: number) => {
    alert(`${proposalId} numaralı teklif kabul ediliyor...`);
  };

  const handleRejectProposal = (proposalId: number) => {
    alert(`${proposalId} numaralı teklif reddediliyor...`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Hoş geldin, <span className="text-primary-500">{profile?.name || user.email}!</span>
          </h1>
          <p className="text-gray-600">İşte güncel takas durumun ve fırsatların</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change} bu ay</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <div className={stat.color}>{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', label: 'Genel Bakış' },
                { id: 'exchanges', label: 'Takaslarım' },
                { id: 'proposals', label: 'Teklifler' },
                { id: 'skills', label: 'Yeteneklerim' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Recent Exchanges */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Son Takaslar</h2>
                  <button 
                    onClick={() => setActiveTab('exchanges')}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Tümünü Gör
                  </button>
                </div>
                
                <div className="space-y-4">
                  {userExchanges.slice(0, 3).map(exchange => (
                    <div key={exchange.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-gray-900">Yetenek Takası</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exchange.status)}`}>
                          {getStatusText(exchange.status)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <span>Durum: {getStatusText(exchange.status)}</span>
                        </div>
                        <span>{new Date(exchange.created_at).toLocaleDateString('tr-TR')}</span>
                      </div>
                      
                      {exchange.status === 'in_progress' && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>İlerleme</span>
                            <span>%60</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: '60%' }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions & Profile Summary */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Hızlı İşlemler</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => window.location.href = '/create-listing'}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg bg-primary-500 hover:bg-primary-600 text-white hover:shadow-lg transition-all duration-200"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Yeni Takas İlanı</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('proposals')}
                    className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <Eye className="h-5 w-5" />
                    <span>Teklifleri Görüntüle</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200">
                    <MessageCircle className="h-5 w-5" />
                    <span>Mesajlarım</span>
                  </button>
                </div>
              </div>

              {/* Profile Summary */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Profil Özeti</h2>
                <div className="text-center">
                  {user.avatar ? (
                    <img src={user.avatar} alt="Profile" className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
                  ) : (
                    <div className="w-20 h-20 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-white">
                        {(profile?.name || user.email || 'U').charAt(0)}
                      </span>
                    </div>
                  )}
                  <h3 className="font-semibold text-gray-900 mb-1">{profile?.name || user.email}</h3>
                  <p className="text-gray-600 text-sm mb-4">{offeredSkills.map(s => s.name).join(', ')}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary-600">{profile?.completed_exchanges || 0}</div>
                      <div className="text-xs text-gray-600">Takas</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary-600">{profile?.rating || 0}</div>
                      <div className="text-xs text-gray-600">Puan</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'proposals' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Gelen Teklifler</h2>
              <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                {pendingProposals.length} yeni teklif
              </span>
            </div>

            <div className="space-y-6">
              {pendingProposals.map(proposal => (
                <div key={proposal.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img src={proposal.avatar} alt={proposal.from} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <h3 className="font-medium text-gray-900">{proposal.from}</h3>
                        <p className="text-sm text-gray-600">{new Date(proposal.date).toLocaleDateString('tr-TR')} tarihinde gönderildi</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h4 className="font-medium text-green-800 mb-1">Sunuyor</h4>
                      <p className="text-green-700">{proposal.offering}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-medium text-blue-800 mb-1">İstiyor</h4>
                      <p className="text-blue-700">{proposal.wanting}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Mesaj</h4>
                    <p className="text-gray-700">{proposal.message}</p>
                  </div>

                  <div className="flex justify-end space-x-3">
                    <button 
                      onClick={() => handleRejectProposal(proposal.id)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      Reddet
                    </button>
                    <button 
                      onClick={() => handleAcceptProposal(proposal.id)}
                      className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                    >
                      <span>Kabul Et</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Yeteneklerim</h2>
              <button className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors duration-200 flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>Yetenek Ekle</span>
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offeredSkills.map((skill, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-gray-900">{skill.name}</h3>
                    <span className="text-sm text-gray-600">{skill.category}</span>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Seviye</span>
                      <span className="font-medium text-gray-900">%{skill.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;