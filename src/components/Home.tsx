import { useNavigate } from 'react-router';
import { Star } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'sports',
      icon: '⚽',
      title: '스포츠',
      description: '운동 후 함께 맛있는 식사',
      color: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      available: 3,
    },
    {
      id: 'esports',
      icon: '🎮',
      title: 'e-스포츠 게임',
      description: '롤·발로란트 함께 즐기기',
      color: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      available: 2,
    },
    {
      id: 'music',
      icon: '🎵',
      title: '노래·공연',
      description: '공연 함께 보고 이야기 나누기',
      color: 'bg-pink-50',
      iconBg: 'bg-pink-100',
      available: 4,
    },
    {
      id: 'hobby',
      icon: '✨',
      title: '아무개',
      description: '트렌디한 취미 소모임',
      color: 'bg-purple-50',
      iconBg: 'bg-purple-100',
      available: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">안녕하세요, 김민지님 👋</h1>
          <div className="flex items-center gap-1 bg-purple-50 px-3 py-1.5 rounded-full">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold text-purple-700">4.5</span>
          </div>
        </div>
        <p className="text-gray-500">오늘은 어떤 모임에 참여해볼까요?</p>
      </div>

      {/* Category Cards */}
      <div className="px-6 py-8">
        <div className="grid grid-cols-2 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => navigate(`/category/${category.id}`)}
              className={`${category.color} rounded-3xl p-5 text-left transition-all hover:scale-105 active:scale-95 border border-gray-100`}
            >
              <div className={`${category.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4`}>
                <span className="text-3xl">{category.icon}</span>
              </div>
              <h3 className="font-bold text-lg mb-1">{category.title}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {category.description}
              </p>
              <div className="flex items-center text-purple-600 font-semibold text-sm">
                <span>{category.available}개 모임 활성</span>
                <span className="ml-1">›</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}