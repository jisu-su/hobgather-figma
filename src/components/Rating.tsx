import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Clock, Heart, Smile } from 'lucide-react';

export default function Rating() {
  const { meetingId } = useParams();
  const navigate = useNavigate();

  const [ratings, setRatings] = useState<Record<number, {
    punctuality: number;
    manner: number;
    kindness: number;
  }>>({});

  const teammates = [
    { id: 1, name: '김민수', avatar: '👨' },
    { id: 2, name: '이지은', avatar: '👩' },
    { id: 3, name: '박준호', avatar: '👨' },
  ];

  const ratingCategories = [
    { 
      id: 'punctuality', 
      label: '시간 엄수', 
      icon: Clock,
      description: '약속 시간을 잘 지켰나요?'
    },
    { 
      id: 'manner', 
      label: '매너', 
      icon: Heart,
      description: '예의 바르고 배려심이 있었나요?'
    },
    { 
      id: 'kindness', 
      label: '친절도', 
      icon: Smile,
      description: '친절하고 함께하기 좋았나요?'
    },
  ];

  const handleRating = (teammateId: number, category: string, score: number) => {
    setRatings(prev => ({
      ...prev,
      [teammateId]: {
        ...prev[teammateId],
        [category]: score,
      },
    }));
  };

  const handleSubmit = () => {
    // Check if all ratings are complete
    const allRated = teammates.every(teammate => {
      const rating = ratings[teammate.id];
      return rating && 
             rating.punctuality && 
             rating.manner && 
             rating.kindness;
    });

    if (!allRated) {
      alert('모든 팀원에 대한 평가를 완료해주세요!');
      return;
    }

    alert('평가가 완료되었습니다! 감사합니다 😊');
    navigate('/mypage');
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-6 pt-8 pb-8">
        <button 
          onClick={() => navigate('/mypage')}
          className="mb-4 p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold mb-2">모임 평가하기</h1>
        <p className="text-white/90">함께한 팀원들을 평가해주세요</p>
      </div>

      {/* Info Banner */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            ⭐ 솔직한 평가는 더 나은 모임 문화를 만듭니다
          </p>
        </div>
      </div>

      {/* Rating Cards */}
      <div className="px-6 space-y-6">
        {teammates.map((teammate) => (
          <div 
            key={teammate.id}
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200"
          >
            {/* Teammate Info */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-100">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white text-2xl">
                {teammate.avatar}
              </div>
              <div>
                <h3 className="font-bold text-lg">{teammate.name}</h3>
                <p className="text-sm text-gray-500">함께한 팀원</p>
              </div>
            </div>

            {/* Rating Categories */}
            <div className="space-y-5">
              {ratingCategories.map((category) => {
                const Icon = category.icon;
                const currentRating = ratings[teammate.id]?.[category.id as keyof typeof ratings[number]] || 0;

                return (
                  <div key={category.id}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-5 h-5 text-purple-500" />
                      <span className="font-semibold">{category.label}</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{category.description}</p>
                    
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          onClick={() => handleRating(teammate.id, category.id, score)}
                          className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                            currentRating >= score
                              ? 'bg-gradient-to-r from-purple-500 to-violet-500 text-white shadow-md scale-105'
                              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                          }`}
                        >
                          {score === 1 && '😞'}
                          {score === 2 && '😐'}
                          {score === 3 && '🙂'}
                          {score === 4 && '😊'}
                          {score === 5 && '😍'}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="fixed bottom-20 left-0 right-0 px-6 pb-6 bg-gradient-to-t from-white via-white to-transparent pt-4">
        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all active:scale-95"
        >
          평가 완료하기
        </button>
      </div>

      {/* Info Section */}
      <div className="px-6 mt-6 pb-8">
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <h4 className="font-bold text-amber-900 mb-2">📌 평가 안내</h4>
          <ul className="space-y-1 text-sm text-amber-800">
            <li>• 평가는 익명으로 진행되며 상대방에게 공개되지 않습니다</li>
            <li>• 평가 결과는 평점에 반영됩니다</li>
            <li>• 노쇼한 팀원은 별도로 신고해주세요</li>
          </ul>
        </div>
      </div>
    </div>
  );
}