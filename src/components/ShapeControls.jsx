import React from 'react';

const ShapeControls = ({ shapeType, setShapeType, shapeColor, setShapeColor, addShape }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Shape Controls</h2>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Shape Type</label>
          <select
            value={shapeType}
            onChange={(e) => setShapeType(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="rectangle">Rectangle</option>
            <option value="circle">Circle</option>
            <option value="triangle">Triangle</option>
            <option value="polygon">Polygon</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
          <input
            type="color"
            value={shapeColor}
            onChange={(e) => setShapeColor(e.target.value)}
            className="w-full h-10"
          />
        </div>
        <button
          onClick={addShape}
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded"
        >
          Add Shape
        </button>
      </div>
    </div>
  );
};

export default ShapeControls;