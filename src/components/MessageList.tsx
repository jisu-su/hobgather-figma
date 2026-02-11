import React from 'react';

const MessageList = ({ messages, currentUserId }: { messages: any[], currentUserId: string }) => {
  return (
    <div className="flex flex-col p-4 space-y-2 overflow-y-auto h-[400px]">
      {messages.map((msg) => (
        <div key={msg.id} className={`flex ${msg.sender_id === currentUserId ? 'justify-end' : 'justify-start'}`}>
          <div className={`p-2 rounded-lg ${msg.sender_id === currentUserId ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}`}>
            {msg.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageList;