import { useState } from 'react'
import { Send, Phone, Video, MoreVertical, Image, Paperclip, Smile, Search, CheckCheck } from 'lucide-react'
import { caregivers } from '../data/caregivers'

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(0)
  const [newMessage, setNewMessage] = useState('')

  const conversations = [
    {
      caregiver: caregivers[0],
      lastMessage: 'I can definitely prepare that menu! Would Tuesday at 4 PM work?',
      time: '2 min ago',
      unread: 2,
      messages: [
        { id: 1, from: 'me', text: 'Hi Priya! I saw your profile and would love to discuss weekly meal prep.', time: '10:30 AM' },
        { id: 2, from: 'them', text: 'Hello! Thank you for reaching out. I would be happy to help with your meal prep. What kind of cuisine are you looking for?', time: '10:32 AM' },
        { id: 3, from: 'me', text: 'We love North Indian food - dal, roti, sabzi, rice dishes. Maybe 4-5 meals worth for the week?', time: '10:35 AM' },
        { id: 4, from: 'them', text: 'Perfect! I specialize in exactly that. I usually prep on Tuesdays. I can make dal tadka, paneer dishes, mixed vegetable curry, rajma, and fresh roti/paratha.', time: '10:38 AM' },
        { id: 5, from: 'me', text: 'That sounds amazing! What would the cost be for a weekly meal prep like that?', time: '10:40 AM' },
        { id: 6, from: 'them', text: 'I can definitely prepare that menu! Would Tuesday at 4 PM work?', time: '10:42 AM' },
      ],
    },
    {
      caregiver: caregivers[1],
      lastMessage: 'The kids had a wonderful time today! They finished their homework and we did some art.',
      time: '1 hour ago',
      unread: 0,
      messages: [
        { id: 1, from: 'them', text: 'Good evening! Just wanted to let you know the kids had a wonderful time today.', time: '6:00 PM' },
        { id: 2, from: 'them', text: 'The kids had a wonderful time today! They finished their homework and we did some art.', time: '6:01 PM' },
      ],
    },
    {
      caregiver: caregivers[3],
      lastMessage: 'Max was great on our walk today! Attached some photos 📸',
      time: '3 hours ago',
      unread: 1,
      messages: [
        { id: 1, from: 'them', text: 'Max was great on our walk today! Attached some photos 📸', time: '2:00 PM' },
      ],
    },
  ]

  const activeConvo = conversations[selectedConversation]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="section-padding py-6">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-[calc(100vh-12rem)]">
          <div className="flex h-full">
            {/* Conversation List */}
            <div className="w-full sm:w-80 border-r border-gray-100 flex flex-col">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900 mb-3">Messages</h2>
                <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Search messages..." className="bg-transparent outline-none text-sm flex-1" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {conversations.map((convo, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedConversation(i)}
                    className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${selectedConversation === i ? 'bg-primary-50' : ''}`}
                  >
                    <div className="relative flex-shrink-0">
                      <img src={convo.caregiver.photo} alt={convo.caregiver.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-sage-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-900 text-sm truncate">{convo.caregiver.name}</p>
                        <span className="text-xs text-gray-400 flex-shrink-0">{convo.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">{convo.lastMessage}</p>
                    </div>
                    {convo.unread > 0 && (
                      <span className="w-5 h-5 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0">
                        {convo.unread}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="hidden sm:flex flex-1 flex-col">
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <img src={activeConvo.caregiver.photo} alt={activeConvo.caregiver.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{activeConvo.caregiver.name}</p>
                    <p className="text-xs text-sage-500">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Phone className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Video className="w-4 h-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeConvo.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                      msg.from === 'me' 
                        ? 'bg-primary-600 text-white rounded-br-md' 
                        : 'bg-gray-100 text-gray-700 rounded-bl-md'
                    }`}>
                      <p>{msg.text}</p>
                      <div className={`flex items-center gap-1 mt-1 ${msg.from === 'me' ? 'justify-end' : ''}`}>
                        <span className={`text-[10px] ${msg.from === 'me' ? 'text-primary-200' : 'text-gray-400'}`}>{msg.time}</span>
                        {msg.from === 'me' && <CheckCheck className="w-3 h-3 text-primary-200" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Paperclip className="w-5 h-5 text-gray-400" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Image className="w-5 h-5 text-gray-400" />
                  </button>
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="flex-1 px-4 py-2.5 bg-gray-50 rounded-xl outline-none text-sm"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Smile className="w-5 h-5 text-gray-400" />
                  </button>
                  <button className="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
