import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchRestaurantById } from '../api/mockData';
import Header from '../components/Header';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [restaurant, setRestaurant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [logoPosition, setLogoPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [logoSize, setLogoSize] = useState(80);

  // Create a simple Fastor logo (in real app, use an actual image)
  const createFastorLogo = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    // Draw a simple logo with "F" inside a circle
    ctx.fillStyle = '#2563eb'; // Blue color
    ctx.beginPath();
    ctx.arc(100, 100, 80, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 80px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('F', 100, 100);
    
    return canvas.toDataURL();
  };

  const logoImage = createFastorLogo();

  useEffect(() => {
    loadRestaurant();
  }, [id]);

  useEffect(() => {
    if (restaurant && canvasRef.current) {
      drawCanvas();
    }
  }, [restaurant, logoPosition, logoSize]);

  const loadRestaurant = async () => {
    try {
      setIsLoading(true);
      const response = await fetchRestaurantById(id);
      setRestaurant(response.data);
      
      // Initialize logo position to center
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (canvas) {
          setLogoPosition({
            x: (canvas.width - logoSize) / 2,
            y: (canvas.height - logoSize) / 2
          });
        }
      }, 100);
    } catch (err) {
      setError('Restaurant not found');
      console.error('Error fetching restaurant:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !restaurant) return;

    const ctx = canvas.getContext('2d');
    const restaurantImg = new Image();
    const logoImg = new Image();

    restaurantImg.crossOrigin = 'anonymous';
    restaurantImg.src = restaurant.imageURL;

    restaurantImg.onload = () => {
      // Set canvas dimensions to match the restaurant image
      canvas.width = restaurantImg.width;
      canvas.height = restaurantImg.height;

      // Draw restaurant image
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(restaurantImg, 0, 0, canvas.width, canvas.height);

      // Draw logo
      logoImg.src = logoImage;
      logoImg.onload = () => {
        ctx.drawImage(logoImg, logoPosition.x, logoPosition.y, logoSize, logoSize);
      };
    };

    restaurantImg.onerror = () => {
      console.error('Failed to load restaurant image');
    };
  };

  const handleMouseDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if click is on logo
    if (
      x >= logoPosition.x &&
      x <= logoPosition.x + logoSize &&
      y >= logoPosition.y &&
      y <= logoPosition.y + logoSize
    ) {
      setIsDragging(true);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - logoSize / 2;
    const y = e.clientY - rect.top - logoSize / 2;

    // Keep logo within canvas bounds
    const boundedX = Math.max(0, Math.min(x, canvas.width - logoSize));
    const boundedY = Math.max(0, Math.min(y, canvas.height - logoSize));

    setLogoPosition({ x: boundedX, y: boundedY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleShare = async () => {
    if (!navigator.share) {
      alert("Web Share API is not supported in your browser. You can take a screenshot instead.");
      return;
    }

    try {
      const canvas = canvasRef.current;
      canvas.toBlob(async (blob) => {
        const file = new File([blob], `Fastor-${restaurant.name}.png`, { type: 'image/png' });

        await navigator.share({
          files: [file],
          title: `Check out ${restaurant.name} on Fastor!`,
          text: `I discovered ${restaurant.name} using the Fastor app. Check it out!`,
        });
      }, 'image/png');
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Error sharing:', error);
        alert('Sharing failed. Please try again.');
      }
    }
  };

  const increaseLogoSize = () => {
    setLogoSize(prev => Math.min(prev + 20, 200));
  };

  const decreaseLogoSize = () => {
    setLogoSize(prev => Math.max(prev - 20, 40));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="Restaurant Details" showBack={true} />
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title="Restaurant Details" showBack={true} />
        <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <p className="text-red-500 mb-4">{error || 'Restaurant not found'}</p>
            <button
              onClick={() => navigate('/list')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Back to Restaurants
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Superimpose Logo" showBack={true} />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-2/3">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{restaurant.name}</h2>
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <span className="text-yellow-500 mr-1">★</span>
                  {restaurant.rating}
                </span>
                <span>{restaurant.cuisine}</span>
                <span>{restaurant.deliveryTime}</span>
              </div>
              <p className="text-gray-700 mb-4">{restaurant.address}</p>

              <div 
                className="relative border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-100"
                style={{ maxWidth: '100%', maxHeight: '500px' }}
              >
                <canvas
                  ref={canvasRef}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  className="max-w-full h-auto cursor-move"
                  style={{ display: 'block', margin: '0 auto' }}
                />
                {isDragging && (
                  <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center">
                    <span className="text-white font-semibold">Dragging Logo...</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Logo Controls</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo Size: {logoSize}px
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={decreaseLogoSize}
                        className="flex-1 bg-gray-200 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-300 transition duration-200 font-medium"
                      >
                        Smaller
                      </button>
                      <button
                        onClick={increaseLogoSize}
                        className="flex-1 bg-gray-200 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-300 transition duration-200 font-medium"
                      >
                        Larger
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Logo Position
                    </label>
                    <div className="text-sm text-gray-600 bg-white p-3 rounded border">
                      X: {Math.round(logoPosition.x)}px, Y: {Math.round(logoPosition.y)}px
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleShare}
                      className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200 font-medium flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      Share Image
                    </button>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">Instructions:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Drag the logo to reposition it</li>
                    <li>• Adjust logo size using buttons</li>
                    <li>• Click Share to share the image</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RestaurantDetail;