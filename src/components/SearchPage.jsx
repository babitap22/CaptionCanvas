// SearchPage.js
import { useState } from 'react';

const SearchPage = ({ onImageSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchImages = async () => {
    if (!searchTerm.trim()) {
      setError('Please enter a search term');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://api.unsplash.com/search/photos?query=${searchTerm}&per_page=20`, {
        headers: { 
          Authorization: 'Client-ID VnDSxS0PtqyZ_BJXAPiLEhhKkU-O1K6ozBgc5VENWLA'
        }
      });
      if (!response.ok) throw new Error('Failed to fetch images');
      const data = await response.json();
      setImages(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6  shadow-md">
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter your search term"
            className="flex-1 p-2 border border-gray-300 rounded"
            onKeyPress={(e) => e.key === 'Enter' && searchImages()}
          />
          <button onClick={searchImages} disabled={loading} className="bg-blue-500 text-white px-4 py-2 disabled:bg-blue-300">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image) => (
            <div key={image.id} className="bg-white overflow-hidden shadow">
              <img src={image.urls.regular} alt={image.alt_description || 'Unsplash image'} className="w-full h-48 object-cover" />
              <div className="p-3">
                <p className="text-sm text-gray-600">By {image.user.name}</p>
                <button onClick={() => onImageSelect(image.urls.full)} className="mt-2 w-full bg-green-500 text-white py-1 px-3 text-sm">
                  Add Captions
                </button>
                console.log()
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;