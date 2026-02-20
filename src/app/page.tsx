// 簡易版の構成イメージ（実際にはこれをGitHubにアップします）
import React, { useState } from 'react';

export default function FAQApp() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('TANOMU');
  const [answer, setAnswer] = useState('');

  const handleSearch = async () => {
    setAnswer("AIがマニュアルを確認中...");
    // ここでGemini APIを呼び出す処理（Vercelの環境変数を使用）
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* ヘッダー */}
      <header className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-blue-900">社内FAQ</h1>
        <button className="text-sm bg-white border px-3 py-1 rounded">管理者ログイン</button>
      </header>

      {/* メイン検索 */}
      <main className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm p-6">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['TANOMU', 'インフォマート', 'Liny'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${category === cat ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
            >
              {cat === 'TANOMU' ? cat : `${cat} (準備中)`}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-2">
          <input 
            className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 outline-none"
            placeholder={`${category}について質問してください...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSearch} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">
            検索
          </button>
        </div>

        {/* 回答エリア */}
        {answer && (
          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h2 className="font-bold text-blue-900 mb-2">AIの回答:</h2>
            <p className="text-gray-700 leading-relaxed">{answer}</p>
          </div>
        )}
      </main>
    </div>
  );
}
