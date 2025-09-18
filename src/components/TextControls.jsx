
import React from 'react'

const TextControls = ({
    textValue,
    setTextValue,
    textColor,
    setTextColor,
    addText,
    updateText,
    hasActiveText,
  }) => {
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Text Controls</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Text</label>
            <input
              type="text"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-full h-10"
            />
          </div>
          {hasActiveText ? (
            <button
              onClick={updateText}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
            >
              Update Text
            </button>
          ) : (
            <button
              onClick={addText}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
            >
              Add Text
            </button>
          )}
        </div>
      </div>
    );
  };
  
  export default TextControls;