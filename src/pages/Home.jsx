import { useState } from 'react';
import SearchPage from '../components/SearchPage';
import CaptionEditor from '../components/CaptionEditor';

function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Image Caption Editor</h1>
      {!selectedImage ? (
        <SearchPage onImageSelect={setSelectedImage} />
      ) : (
        <CaptionEditor imageUrl={selectedImage} onBack={() => setSelectedImage(null)} />
      )}
    </div>
  );
}

export default Home;