import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import ShapeControls from "./ShapeControls";
import TextControls from "./TextControls";

const CaptionEditor = ({ imageUrl, onBack }) => {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);
  const [activeObject, setActiveObject] = useState(null);
  const [textColor, setTextColor] = useState("#000000");
  const [textValue, setTextValue] = useState("Your caption here");
  const [shapeColor, setShapeColor] = useState("#FF0000");
  const [shapeType, setShapeType] = useState("rectangle");

  useEffect(() => {
    console.log("Received Image URL:", imageUrl);
  }, [imageUrl]);

  useEffect(() => {
    const initCanvas = new fabric.Canvas(canvasRef.current, {
      width: 800, // Default width
      height: 600, // Default height
      backgroundColor: "#ffffff",
    });

    setCanvas(initCanvas);

    return () => {
      initCanvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (!canvas || !imageUrl) return;

    console.log("Loading image onto canvas:", imageUrl);
    canvas.clear();

    fabric.Image.fromURL(
      imageUrl,
      (img) => {
        if (!img) {
          console.error("Error loading image");
          return;
        }

        // Get original image size
        const imgWidth = img.width;
        const imgHeight = img.height;

        // Set dynamic canvas size based on image size
        const maxWidth = 800;
        const maxHeight = 600;
        let scale = Math.min(maxWidth / imgWidth, maxHeight / imgHeight, 1);

        const newWidth = imgWidth * scale;
        const newHeight = imgHeight * scale;

        canvas.setWidth(newWidth);
        canvas.setHeight(newHeight);

        img.scale(scale);
        img.set({
          left: (newWidth - img.width * scale) / 2,
          top: (newHeight - img.height * scale) / 2,
          selectable: false,
        });

        canvas.add(img);
        canvas.sendToBack(img);
        canvas.renderAll();
      },
      { crossOrigin: "anonymous" }
    ); // Ensure CORS compliance
  }, [imageUrl, canvas]);

  const addText = () => {
    if (!canvas) return;

    const text = new fabric.Textbox(textValue, {
      left: 100,
      top: 100,
      width: 200,
      fontSize: 20,
      fill: textColor,
      fontFamily: "Arial",
      editable: true,
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  };

  const updateText = () => {
    if (!activeObject || activeObject.type !== "textbox") return;

    activeObject.set("text", textValue);
    activeObject.set("fill", textColor);
    canvas.renderAll();
  };

  const addShape = () => {
    if (!canvas) return;

    let shape;
    const left = 100;
    const top = 100;
    const fill = shapeColor;

    switch (shapeType) {
      case "rectangle":
        shape = new fabric.Rect({ left, top, width: 100, height: 100, fill });
        break;
      case "circle":
        shape = new fabric.Circle({ left, top, radius: 50, fill });
        break;
      case "triangle":
        shape = new fabric.Triangle({ left, top, width: 100, height: 100, fill });
        break;
      default:
        return;
    }

    canvas.add(shape);
    canvas.setActiveObject(shape);
    canvas.renderAll();
  };

  const deleteSelected = () => {
    if (!canvas || !activeObject) return;

    canvas.remove(activeObject);
    setActiveObject(null);
    canvas.renderAll();
  };

  const downloadImage = () => {
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = "captioned-image.png";
    link.href = canvas.toDataURL({ format: "png", quality: 1 });
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={onBack}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          Back to Search
        </button>
        <button
          onClick={downloadImage}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Download Image
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="bg-white p-4 shadow-md flex-1">
          <canvas ref={canvasRef} className="border border-gray-300" />
        </div>

        <div className="bg-white p-4 shadow-md w-full md:w-64">
          <TextControls
            textValue={textValue}
            setTextValue={setTextValue}
            textColor={textColor}
            setTextColor={setTextColor}
            addText={addText}
            updateText={updateText}
            hasActiveText={activeObject?.type === "textbox"}
          />

          <ShapeControls
            shapeType={shapeType}
            setShapeType={setShapeType}
            shapeColor={shapeColor}
            setShapeColor={setShapeColor}
            addShape={addShape}
          />

          {activeObject && (
            <div className="mt-4">
              <button
                onClick={deleteSelected}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
              >
                Delete Selected
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaptionEditor;
