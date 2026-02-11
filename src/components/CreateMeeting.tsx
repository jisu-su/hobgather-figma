import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function CreateMeeting() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    date: '',
    location: '',
    maxParticipants: '4',
  });

  const categories = [
    { id: 'sports', label: '스포츠', icon: '⚽' },
    { id: 'esports', label: 'e-스포츠 게임', icon: '🎮' },
    { id: 'music', label: '노래·공연', icon: '🎵' },
    { id: 'hobby', label: '아무개', icon: '✨' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('모임이 생성되었습니다! 🎉');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-6 pt-8 pb-8">
        <button 
          onClick={() => navigate('/')}
          className="mb-4 p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold mb-2">새 모임 만들기</h1>
        <p className="text-white/90">새로운 인연을 만들어보세요</p>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
        {/* Category Selection */}
        <div>
          <label className="block font-semibold mb-3">카테고리 *</label>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat.id })}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  formData.category === cat.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="text-sm font-semibold">{cat.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block font-semibold mb-2">모임 제목 *</label>
          <input
            type="text"
            required
            placeholder="예) 홍대 근처 축구 후 삼겹살"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-2">모임 설명 *</label>
          <textarea
            required
            placeholder="모임에 대해 자세히 설명해주세요"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 resize-none"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block font-semibold mb-2">모임 날짜 *</label>
          <input
            type="datetime-local"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block font-semibold mb-2">모임 장소 *</label>
          <input
            type="text"
            required
            placeholder="예) 홍대 상상마당 풍살장"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Max Participants */}
        <div>
          <label className="block font-semibold mb-2">모집 인원 *</label>
          <select
            value={formData.maxParticipants}
            onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
          >
            <option value="2">2명</option>
            <option value="3">3명</option>
            <option value="4">4명</option>
            <option value="5">5명</option>
            <option value="6">6명</option>
            <option value="8">8명</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold py-4 rounded-2xl hover:shadow-lg transition-all active:scale-95"
        >
          모임 만들기
        </button>

        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200">
          <p className="text-sm text-purple-700 text-center">
            💡 모집 기간은 자동으로 3일로 설정됩니다
          </p>
        </div>
      </form>
    </div>
  );
}