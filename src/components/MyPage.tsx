import { useNavigate } from 'react-router';
import { Star, AlertTriangle, Award, Calendar, Settings } from 'lucide-react';

export default function MyPage() {
  const navigate = useNavigate();

  const userStats = {
    name: '김민지',
    rating: 4.5,
    noShowCount: 0,
    totalMeetings: 5,
    completedMeetings: 5,
  };

  const meetingHistory = [
    {
      id: 1,
      title: '홍대 근처 축구 후 삼겹살',
      date: '2026.02.08',
      status: 'completed',
      category: '스포츠',
    },
    {
      id: 2,
      title: '강남 배드민턴 + 치맥',
      date: '2026.02.01',
      status: 'completed',
      category: '스포츠',
    },
    {
      id: 3,
      title: '롤 듀오 랭크 게임',
      date: '2026.01.28',
      status: 'completed',
      category: 'e-스포츠',
    },
    {
      id: 4,
      title: '인디밴드 공연 관람',
      date: '2026.01.20',
      status: 'completed',
      category: '노래·공연',
    },
    {
      id: 5,
      title: '홈카페 브런치 모임',
      date: '2026.01.15',
      status: 'completed',
      category: '아무개',
    },
  ];

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 4.0) return 'text-blue-600';
    return 'text-gray-600';
  };

  const getRatingBgColor = (rating: number) => {
    if (rating >= 4.5) return 'from-green-400 to-emerald-400';
    if (rating >= 4.0) return 'from-blue-400 to-cyan-400';
    return 'from-gray-400 to-slate-400';
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating)
            ? 'text-yellow-500 fill-yellow-500'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-6 pt-8 pb-24">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">마이페이지</h1>
          <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-white to-purple-200 flex items-center justify-center text-4xl">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{userStats.name}</h2>
              <div className="text-white/80 text-sm mt-1">
                참여 모임 {userStats.totalMeetings}회
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className={`bg-gradient-to-r ${getRatingBgColor(userStats.rating)} rounded-2xl p-4`}>
            <div className="flex items-center justify-between text-white mb-2">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 fill-white" />
                <span className="font-semibold">평점</span>
              </div>
              <span className="text-2xl font-bold">{userStats.rating}/5.0</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              {renderStars(userStats.rating)}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-16 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-purple-500" />
              <span className="text-sm text-gray-600">완료한 모임</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">
              {userStats.completedMeetings}회
            </div>
          </div>

          <div className={`rounded-2xl p-4 shadow-sm border ${
            userStats.noShowCount >= 3 
              ? 'bg-red-50 border-red-200' 
              : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className={`w-5 h-5 ${
                userStats.noShowCount >= 3 ? 'text-red-500' : 'text-orange-500'
              }`} />
              <span className="text-sm text-gray-600">노쇼 횟수</span>
            </div>
            <div className={`text-2xl font-bold ${
              userStats.noShowCount >= 3 ? 'text-red-600' : 'text-orange-600'
            }`}>
              {userStats.noShowCount}회
            </div>
          </div>
        </div>

        {/* No Show Warning */}
        {userStats.noShowCount >= 2 && (
          <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-red-700 mb-1">
                  ⚠️ 경고: 노쇼 누적 주의
                </div>
                <div className="text-sm text-red-600">
                  노쇼�� 3회 누적되면 서비스 이용이 제한됩니다. 
                  약속은 꼭 지켜주세요!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* No Show Info */}
        <div className="mt-4 bg-purple-50 border border-purple-200 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-purple-700">
              <span className="font-bold">노쇼 정책:</span> 노쇼 3회 누적 시 서비스 이용이 자동으로 제한됩니다. 건강한 모임 문화를 위해 약속을 꼭 지켜주세요!
            </div>
          </div>
        </div>
      </div>

      {/* Meeting History */}
      <div className="px-6 pb-8">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          참여 이력
        </h3>

        <div className="space-y-3">
          {meetingHistory.map((meeting) => (
            <div
              key={meeting.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold">{meeting.title}</h4>
                  <div className="text-sm text-gray-500 mt-1">{meeting.date}</div>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  완료
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="bg-gray-100 px-3 py-1 rounded-lg text-xs text-gray-600">
                  {meeting.category}
                </div>
                <button
                  onClick={() => navigate(`/rating/${meeting.id}`)}
                  className="text-purple-600 text-sm font-semibold hover:underline"
                >
                  평가하기 →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rating Badge Info */}
      <div className="px-6 pb-8">
        <div className="bg-purple-50 rounded-3xl p-6 border border-purple-200">
          <h3 className="font-bold mb-3">⭐ 평점 안내</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-500">🌟</span>
              <span><strong>4.5점 이상:</strong> 환상적인 팀원! 최고의 신뢰도</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500">⭐</span>
              <span><strong>4.0점 이상:</strong> 믿을 수 있는 좋은 팀원</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-500">😐</span>
              <span><strong>4.0점 미만:</strong> 매너 개선이 필요해요</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}