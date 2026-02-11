import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Clock, Users } from 'lucide-react';

export default function CategoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const categoryData: Record<string, any> = {
    sports: {
      title: '스포츠',
      icon: '⚽',
      color: 'from-amber-500 to-orange-500',
    },
    esports: {
      title: 'e-스포츠 게임',
      icon: '🎮',
      color: 'from-blue-500 to-indigo-500',
    },
    music: {
      title: '노래·공연',
      icon: '🎵',
      color: 'from-pink-500 to-purple-500',
    },
    hobby: {
      title: '아무개',
      icon: '✨',
      color: 'from-purple-500 to-violet-500',
    },
  };

  const category = categoryData[id || 'sports'];

  const meetings = [
    {
      id: 1,
      title: '홍대 근처 축구 후 삼겹살 🥓',
      description: '주말 오후 축구하고 저녁 같이 먹어요!',
      daysLeft: 2,
      current: 3,
      total: 4,
      location: '홍대',
      date: '2026.02.15',
    },
    {
      id: 2,
      title: '강남 배드민턴 + 치맥 파티',
      description: '배드민턴 치고 치킨 먹으면서 수다 떨어요',
      daysLeft: 5,
      current: 2,
      total: 4,
      location: '강남',
      date: '2026.02.18',
    },
    {
      id: 3,
      title: '여의도 라이딩 크루',
      description: '한강 자전거 타고 맛집 탐방',
      daysLeft: 7,
      current: 1,
      total: 4,
      location: '여의도',
      date: '2026.02.20',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className={`bg-gradient-to-r ${category.color} text-white px-6 pt-8 pb-24 relative`}>
        <button 
          onClick={() => navigate('/')}
          className="mb-6 p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4 mb-3">
          <div className="text-5xl">{category.icon}</div>
          <div>
            <h1 className="text-3xl font-bold">{category.title}</h1>
            <p className="text-white/90 mt-1">활성 모임 {meetings.length}개</p>
          </div>
        </div>
      </div>

      {/* Meetings List */}
      <div className="px-6 -mt-16 pb-8">
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <button
              key={meeting.id}
              onClick={() => navigate(`/meeting/${meeting.id}`)}
              className="w-full bg-white rounded-3xl p-6 shadow-sm border border-gray-200 text-left hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg pr-4">{meeting.title}</h3>
                <div className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  D-{meeting.daysLeft}
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{meeting.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{meeting.current}/{meeting.total}명</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{meeting.date}</span>
                </div>
                <div className="bg-gray-100 px-2 py-1 rounded-lg text-xs">
                  {meeting.location}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-violet-500 h-full rounded-full transition-all"
                  style={{ width: `${(meeting.current / meeting.total) * 100}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}