import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Search } from 'lucide-react';

export default function Chat() {
  const navigate = useNavigate();

  const chatRooms = [
    {
      id: 1,
      title: '홍대 근처 축구 후 삼겹살',
      lastMessage: '내일 몇 시에 만날까요?',
      time: '5분 전',
      unread: 3,
      avatar: '⚽',
    },
    {
      id: 2,
      title: '강남 배드민턴 + 치맥',
      lastMessage: '장소 확정됐어요!',
      time: '1시간 전',
      unread: 0,
      avatar: '🏸',
    },
    {
      id: 3,
      title: '롤 듀오 랭크 게임',
      lastMessage: '오늘 저녁 8시에 해요',
      time: '3시간 전',
      unread: 1,
      avatar: '🎮',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-6">채팅</h1>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="채팅방 검색"
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
          />
        </div>

        {/* Chat List */}
        <div className="space-y-3">
          {chatRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => { }}
              className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-200 text-left hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-2xl flex-shrink-0">
                  {room.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold truncate pr-2">{room.title}</h3>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{room.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate pr-2">{room.lastMessage}</p>
                    {room.unread > 0 && (
                      <div className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {room.unread}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {chatRooms.length === 0 && (
          <div className="text-center py-16">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">아직 채팅방이 없어요</p>
            <p className="text-sm text-gray-400">모임에 참여하면 채팅방이 생성됩니다</p>
          </div>
        )}
      </div>
    </div>
  );
}