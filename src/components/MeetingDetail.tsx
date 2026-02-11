import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Users, Clock } from 'lucide-react';

export default function MeetingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 22,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleApply = () => {
    // Navigate to match complete page after 1 second
    setTimeout(() => {
      navigate(`/match-complete/${id}`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-6 pt-8 pb-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold mb-2">홍대 근처 축구 후 삼겹살 🥓</h1>
        <p className="text-white/90">주말 오후 축구하고 저녁 같이 먹어요!</p>
      </div>

      {/* Countdown Timer */}
      <div className="mx-6 -mt-4 bg-white rounded-3xl p-6 shadow-lg border border-gray-200 mb-6">
        <div className="text-center mb-4">
          <div className="text-sm text-gray-500 mb-2">모집 마감까지</div>
          <div className="flex justify-center gap-2">
            <div className="bg-purple-100 text-purple-600 rounded-2xl px-4 py-3 min-w-[60px]">
              <div className="text-2xl font-bold">{timeLeft.days}</div>
              <div className="text-xs">일</div>
            </div>
            <div className="bg-purple-100 text-purple-600 rounded-2xl px-4 py-3 min-w-[60px]">
              <div className="text-2xl font-bold">{timeLeft.hours}</div>
              <div className="text-xs">시간</div>
            </div>
            <div className="bg-purple-100 text-purple-600 rounded-2xl px-4 py-3 min-w-[60px]">
              <div className="text-2xl font-bold">{timeLeft.minutes}</div>
              <div className="text-xs">분</div>
            </div>
            <div className="bg-purple-100 text-purple-600 rounded-2xl px-4 py-3 min-w-[60px]">
              <div className="text-2xl font-bold">{timeLeft.seconds}</div>
              <div className="text-xs">초</div>
            </div>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500">
          ⏰ 마감 후 자동으로 랜덤 매칭됩니다
        </div>
      </div>

      {/* Meeting Info */}
      <div className="px-6 space-y-4 mb-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
          <h3 className="font-bold mb-4">모임 정보</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">모임 날짜</div>
                <div className="font-semibold">2026년 2월 15일 (토) 오후 2시</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">모임 장소</div>
                <div className="font-semibold">홍대 상상마당 풍살장</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">모집 인원</div>
                <div className="font-semibold">4명 (현재 3명 신청)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Current Participants (Hidden) */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">신청자 현황</h3>
            <span className="text-purple-600 font-semibold">3/4</span>
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white text-lg">
                  ?
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-400">익명의 참가자 {i}</div>
                  <div className="text-xs text-gray-400">매칭 완료 후 공개됩니다</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-purple-50 rounded-2xl">
            <p className="text-sm text-purple-700 text-center">
              🎲 랜덤 매칭의 두근거림을 즐겨보세요!
            </p>
          </div>
        </div>

        {/* Meeting Description */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200">
          <h3 className="font-bold mb-3">모임 설명</h3>
          <p className="text-gray-600 leading-relaxed">
            주말 오후에 홍대 근처에서 축구하고 근처 맛집에서 삼겹살 먹으면서
            친해지는 시간을 가져요! 축구 실력은 상관없고, 재밌게 즐기는 게
            중요합니다. 운동 후 맛있는 음식과 함께 새로운 친구들을 만나보세요 😊
          </p>
        </div>
      </div>

      {/* Apply Button */}
      <div className="fixed bottom-20 left-0 right-0 px-6 pb-6 bg-gradient-to-t from-white via-white to-transparent pt-4">
        <button
          onClick={handleApply}
          className="w-full bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all active:scale-95"
        >
          모임 신청하기
        </button>
        <p className="text-center text-xs text-gray-500 mt-2">
          신청 후 마감 시 자동으로 매칭됩니다
        </p>
      </div>
    </div>
  );
}