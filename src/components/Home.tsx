import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

// 카테고리 타입 정의
interface Category {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
  iconBg: string;
  available: number;
}

export default function Home() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 백엔드 API에서 카테고리 데이터 가져오기
    fetch('http://localhost:8000/api/categories')
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('카테고리 로딩 실패:', err);
        setLoading(false);
      });
  }, []);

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