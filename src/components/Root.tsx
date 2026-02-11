import { Outlet, useLocation, useNavigate } from 'react-router';
import { Home, Search, PlusCircle, MessageCircle, User } from 'lucide-react';

export default function Root() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', icon: Home, label: '홈', path: '/' },
    { id: 'search', icon: Search, label: '검색', path: '/search' },
    { id: 'create', icon: PlusCircle, label: '모임 만들기', path: '/create' },
    { id: 'chat', icon: MessageCircle, label: '채팅', path: '/chat' },
    { id: 'mypage', icon: User, label: '마이페이지', path: '/mypage' },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <Outlet />
      
      {/* Bottom Navigation - Purple */}
      <nav className="fixed bottom-0 left-0 right-0 bg-purple-600 safe-area-inset-bottom shadow-lg">
        <div className="max-w-md mx-auto px-4">
          <div className="flex justify-around items-center h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className="flex flex-col items-center justify-center flex-1 h-full"
                >
                  <Icon 
                    className={`w-6 h-6 mb-1 ${
                      isActive ? 'text-white' : 'text-purple-200'
                    }`}
                  />
                  <span 
                    className={`text-xs ${
                      isActive ? 'text-white font-semibold' : 'text-purple-200'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}