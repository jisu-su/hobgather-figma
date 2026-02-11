import React, { useState } from 'react';

const MessageInput = ({ onSend }: { onSend: (text: string) => void }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex p-4 border-t">
      <input 
        className="flex-1 border p-2 rounded-l"
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="메시지를 입력하세요..."
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded-r">전송</button>
    </form>
  );
};

export default MessageInput;