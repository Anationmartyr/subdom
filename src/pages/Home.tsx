import { Link } from 'react-router-dom';

import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  
  // 分享功能
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "每一种好奇值得被认真探索",
        text: "一起来探索自己独特的一面吧！",
        url: window.location.href
      }).catch(err => console.log('分享失败:', err));
    } else {
      navigator.clipboard.writeText(window.location.href)
        .then(() => alert('链接已复制到剪贴板，可以分享给朋友了！'))
        .catch(err => console.log('复制失败:', err));
    }
  };
  return (
  <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex flex-col items-center justify-center p-6">
  <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl relative">
    <div className="p-8">
      {/* 分享按钮 */}
      <button 
        onClick={handleShare}
        className="absolute top-6 right-6 text-gray-500 hover:text-pink-400 transition-colors p-2 rounded-full hover:bg-pink-50"
        aria-label="分享页面"
      >
        <i className="fa-solid fa-share-alt"></i>
      </button>
          <h1 className="text-[clamp(1.8rem,5vw,2.5rem)] font-bold text-center text-gray-800 mb-4">
      每一种好奇值得被认真探索
    </h1>
          <p className="text-gray-600 text-center mb-8">
      如果你偶尔会喜欢羞涩的感觉<br/>
      我们想，和你一起认真看见其中一面的自己
    </p>
          
          <div className="flex justify-center">
        <button 
          onClick={() => navigate('/questionnaire')}
          className="px-8 py-3 bg-gradient-to-r from-pink-300 to-purple-300 text-white rounded-full font-medium shadow-lg hover:from-pink-400 hover:to-purple-400 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:ring-offset-2"
            >
          开始探索之旅
        </button>
          </div>
        </div>
        
        <div className="bg-pink-50 p-6 border-t border-pink-100">
          <div className="flex items-center justify-center space-x-2 text-gray-600 text-sm">
            <i className="fa-regular fa-heart"></i>
            <span>因什么触动，被什么唤起，为什么沉迷</span>
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center text-gray-600 text-sm">
        <p>别怕，它只是具体的感受而已</p>
       </div>
       
       {/* 页脚设计信息 */}
       <div className="text-center text-pink-400 text-sm font-medium mt-12 pt-4 border-t border-pink-100">
         <i className="fa-solid fa-heart mr-1"></i>Designed by 阿狸&边边
       </div>
     </div>
  );
}