import { useState } from 'react';
import { Search as SearchIcon, MapPin, Calendar, TrendingUp, Users } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function Search() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const popularSearches = ['축구', '배드민턴', '러닝', '영화', '게임'];

  const trendingMeetings = [
    {
      id: 1,
      title: '홍대 근처 축구 후 삼겹살',
      category: '스포츠',
      location: '홍대',
      date: '2026.02.15',
      current: 3,
      total: 4,
      trending: true,
    },
    {
      id: 4,
      title: '인디밴드 공연 관람',
      category: '노래·공연',
      location: '홍대',
      date: '2026.02.16',
      current: 4,
      total: 4,
      trending: true,
    },
    {
      id: 5,
      title: '발로란트 랭크 게임',
      category: 'e-스포츠 게임',
      location: '온라인',
      date: '2026.02.14',
      current: 2,
      total: 4,
      trending: true,
    },
  ];

  const searchResults = [
    {
      id: 2,
      title: '강남 배드민턴 + 치맥',
      category: '스포츠',
      location: '강남',
      date: '2026.02.18',
      current: 2,
      total: 4,
    },
    {
      id: 3,
      title: '여의도 라이딩 크루',
      category: '스포츠',
      location: '여의도',
      date: '2026.02.20',
      current: 1,
      total: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-6">모임 검색</h1>

        {/* Search Input */}
        <div className="relative mb-6">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="관심사나 지역으로 검색해보세요"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
          />
        </div>

        {/* Popular Searches */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">인기 검색어</h3>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="px-4 py-2 bg-purple-50 rounded-full border border-purple-200 text-sm text-purple-700 hover:bg-purple-100 transition-all"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Trending Meetings Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-lg">지금 뜨고 있는 모임</h3>
          </div>
          <div className="space-y-4">
            {trendingMeetings.map((meeting) => (
              <button
                key={meeting.id}
                onClick={() => navigate(`/meeting/${meeting.id}`)}
                className="w-full bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl p-5 border-2 border-purple-200 text-left hover:shadow-md transition-all relative overflow-hidden"
              >
                <div className="absolute top-3 right-3">
                  <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    HOT
                  </div>
                </div>
                <div className="flex justify-between items-start mb-3 pr-16">
                  <h4 className="font-bold text-lg">{meeting.title}</h4>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
                  <div className="bg-white px-2 py-1 rounded-lg text-xs font-semibold text-purple-700 border border-purple-200">
                    {meeting.category}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{meeting.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{meeting.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-purple-600 font-semibold">
                    <Users className="w-4 h-4" />
                    <span>{meeting.current}/{meeting.total}명</span>
                  </div>
                  <div className="bg-purple-100 rounded-full h-2 flex-1 ml-3 overflow-hidden">
                    <div 
                      className="bg-purple-500 h-full rounded-full transition-all"
                      style={{ width: `${(meeting.current / meeting.total) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        <div>
          <h3 className="text-sm font-semibold text-gray-600 mb-3">
            검색 결과 {searchResults.length}개
          </h3>
          <div className="space-y-4">
            {searchResults.map((result) => (
              <button
                key={result.id}
                onClick={() => navigate(`/meeting/${result.id}`)}
                className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-200 text-left hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-lg pr-4">{result.title}</h4>
                  <div className="bg-purple-100 text-purple-600 px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap">
                    {result.current}/{result.total}
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <div className="bg-gray-100 px-2 py-1 rounded-lg text-xs">
                    {result.category}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{result.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{result.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}