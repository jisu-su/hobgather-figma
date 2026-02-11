import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function MatchComplete() {
  const { id } = useParams();
  const navigate = useNavigate();

  const teammates = [
    { id: 1, name: '김민수', rating: 4.7, avatar: '👨' },
    { id: 2, name: '이지은', rating: 4.3, avatar: '👩' },
    { id: 3, name: '박준호', rating: 4.5, avatar: '👨' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-12 pb-8">
        {/* Celebration Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="text-center mb-8"
        >
          <div className="text-7xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold mb-2">
            두근거리는 랜덤 매칭 완료!
          </h1>
          <p className="text-gray-600">
            새로운 인연을 만나보세요
          </p>
        </motion.div>

        {/* Meeting Info Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 mb-6"
        >
          <div className="text-center mb-4">
            <div className="inline-block bg-gradient-to-r from-purple-500 to-violet-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-3">
              홍대 근처 축구 후 삼겹살 🥓
            </div>
            <div className="text-sm text-gray-600">2026년 2월 15일 (토) 오후 2시</div>
          </div>
        </motion.div>

        {/* Teammates */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h3 className="font-bold text-lg">함께하는 팀원들</h3>
          </div>

          <div className="space-y-4">
            {teammates.map((teammate, index) => (
              <motion.div
                key={teammate.id}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-purple-50 rounded-2xl border border-purple-100"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white text-2xl">
                  {teammate.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg">{teammate.name}</div>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-purple-600 font-semibold">
                      {teammate.rating}/5.0
                    </span>
                  </div>
                </div>
                <div className="bg-white px-3 py-1 rounded-full text-xs text-gray-600 border border-gray-200">
                  팀원
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-purple-50 rounded-2xl border border-purple-200">
            <p className="text-sm text-purple-700 text-center">
              💡 팀원들과 채팅으로 세부 일정을 조율해보세요!
            </p>
          </div>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="bg-amber-50 rounded-3xl p-6 border border-amber-200"
        >
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <span>⚠️</span>
            꼭 지켜주세요!
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span>약속 시간 5분 전에는 도착해주세요</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span>불가피한 사정이 있다면 최소 1일 전에 알려주세요</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span className="font-semibold text-red-600">노쇼 3회 누적 시 서비스 이용이 제한됩니다</span>
            </li>
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-6 space-y-3"
        >
          <button
            onClick={() => navigate('/chat')}
            className="w-full bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all active:scale-95"
          >
            팀 채팅방 입장하기
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-white border-2 border-gray-200 text-gray-700 font-bold py-4 rounded-2xl hover:bg-gray-50 transition-all active:scale-95"
          >
            홈으로 돌아가기
          </button>
        </motion.div>
      </div>
    </div>
  );
}