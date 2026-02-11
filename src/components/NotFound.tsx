import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-6xl mb-4">🤔</div>
        <h1 className="text-2xl font-bold mb-2">페이지를 찾을 수 없어요</h1>
        <p className="text-gray-600 mb-6">
          요청하신 페이지가 존재하지 않습니다
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold px-6 py-3 rounded-2xl hover:shadow-lg transition-all active:scale-95"
        >
          홈으로 돌아가기
        </button>
      </div>
    </div>
  );
}
