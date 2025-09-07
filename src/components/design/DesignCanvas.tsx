import { useEffect, useRef, useState, useCallback } from "react";
import { Canvas as FabricCanvas, FabricImage, Textbox, Rect } from "fabric";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  RotateCcw, 
  Download, 
  Type, 
  Square, 
  Move, 
  Trash2,
  ZoomIn,
  ZoomOut,
  RotateCw
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface UploadedImage {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
}

interface DesignCanvasProps {
  uploadedImages: UploadedImage[];
  eventDetails: {
    title: string;
    description: string;
    template: string;
  };
}

const DesignCanvas = ({ uploadedImages, eventDetails }: DesignCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeTool, setActiveTool] = useState<"select" | "text" | "rectangle" | "move">("select");
  const [isWatermarked, setIsWatermarked] = useState(true);
  const [zoom, setZoom] = useState([100]);

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: "#ffffff",
    });

    // Add event title as default text
    if (eventDetails.title) {
      const titleText = new Textbox(eventDetails.title, {
        left: 50,
        top: 50,
        fontFamily: "Arial",
        fontSize: 48,
        fontWeight: "bold",
        fill: "#2c3e50",
        width: 700,
        textAlign: "center",
      });
      canvas.add(titleText);
    }

    // Add description if provided
    if (eventDetails.description) {
      const descText = new Textbox(eventDetails.description, {
        left: 50,
        top: 120,
        fontFamily: "Arial",
        fontSize: 24,
        fill: "#34495e",
        width: 700,
        textAlign: "center",
      });
      canvas.add(descText);
    }

    // Add watermark
    addWatermark(canvas);

    setFabricCanvas(canvas);
    toast({
      title: "Canvas ready!",
      description: "Start designing your event sign",
    });

    return () => {
      canvas.dispose();
    };
  }, [eventDetails]);

  // Add uploaded images to canvas
  useEffect(() => {
    if (!fabricCanvas || uploadedImages.length === 0) return;

    uploadedImages.forEach((imgData, index) => {
      FabricImage.fromURL(imgData.url).then((img) => {
        // Scale image to fit nicely on canvas
        const maxWidth = 200;
        const maxHeight = 200;
        const scale = Math.min(maxWidth / img.width!, maxHeight / img.height!);
        
        img.set({
          left: 50 + (index * 220),
          top: 300,
          scaleX: scale,
          scaleY: scale,
        });

        fabricCanvas.add(img);
        fabricCanvas.renderAll();
      });
    });
  }, [uploadedImages, fabricCanvas]);

  const addWatermark = (canvas: FabricCanvas) => {
    // Add multiple watermarks across the canvas
    const watermarks = [];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 2; j++) {
        const watermark = new Textbox("PREVIEW", {
          left: i * 300 + 100,
          top: j * 300 + 150,
          fontFamily: "Arial",
          fontSize: 36,
          fill: "rgba(0, 0, 0, 0.1)",
          angle: -45,
          selectable: false,
          evented: false,
          fontWeight: "bold",
        });
        watermarks.push(watermark);
        canvas.add(watermark);
      }
    }
    return watermarks;
  };

  const handleToolClick = (tool: typeof activeTool) => {
    setActiveTool(tool);

    if (!fabricCanvas) return;

    if (tool === "text") {
      const text = new Textbox("Your Text Here", {
        left: 100,
        top: 200,
        fontFamily: "Arial",
        fontSize: 24,
        fill: "#000000",
        width: 200,
      });
      fabricCanvas.add(text);
      fabricCanvas.setActiveObject(text);
    } else if (tool === "rectangle") {
      const rect = new Rect({
        left: 100,
        top: 200,
        fill: "#3498db",
        width: 150,
        height: 100,
        stroke: "#2980b9",
        strokeWidth: 2,
      });
      fabricCanvas.add(rect);
      fabricCanvas.setActiveObject(rect);
    }

    fabricCanvas.renderAll();
  };

  const handleZoom = useCallback((value: number[]) => {
    const zoomLevel = value[0] / 100;
    setZoom(value);
    
    if (fabricCanvas) {
      fabricCanvas.setZoom(zoomLevel);
      fabricCanvas.renderAll();
    }
  }, [fabricCanvas]);

  const deleteSelected = () => {
    if (!fabricCanvas) return;
    const activeObject = fabricCanvas.getActiveObject();
    if (activeObject) {
      fabricCanvas.remove(activeObject);
      fabricCanvas.renderAll();
      toast({
        title: "Object deleted",
        description: "Selected object has been removed",
      });
    }
  };

  const rotateSelected = () => {
    if (!fabricCanvas) return;
    const activeObject = fabricCanvas.getActiveObject();
    if (activeObject) {
      activeObject.rotate((activeObject.angle || 0) + 90);
      fabricCanvas.renderAll();
    }
  };

  const downloadPreview = () => {
    if (!fabricCanvas) return;
    
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 0.8,
      multiplier: 1,
    });
    
    const link = document.createElement('a');
    link.download = `${eventDetails.title || 'event-sign'}-preview.png`;
    link.href = dataURL;
    link.click();
    
    toast({
      title: "Preview downloaded!",
      description: "Watermarked preview saved to your device",
    });
  };

  const downloadHighRes = () => {
    toast({
      title: "Payment Required",
      description: "Complete payment to download high-resolution version without watermarks",
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <Button
            variant={activeTool === "select" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveTool("select")}
          >
            <Move className="w-4 h-4" />
            Select
          </Button>
          <Button
            variant={activeTool === "text" ? "default" : "outline"}
            size="sm"
            onClick={() => handleToolClick("text")}
          >
            <Type className="w-4 h-4" />
            Text
          </Button>
          <Button
            variant={activeTool === "rectangle" ? "default" : "outline"}
            size="sm"
            onClick={() => handleToolClick("rectangle")}
          >
            <Square className="w-4 h-4" />
            Shape
          </Button>
        </div>

        <div className="h-6 w-px bg-gray-300" />

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={rotateSelected}>
            <RotateCw className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={deleteSelected}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="h-6 w-px bg-gray-300" />

        {/* Zoom control */}
        <div className="flex items-center gap-2 min-w-32">
          <ZoomOut className="w-4 h-4 text-gray-500" />
          <Slider
            value={zoom}
            onValueChange={handleZoom}
            max={200}
            min={50}
            step={10}
            className="flex-1"
          />
          <ZoomIn className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500 min-w-12">{zoom[0]}%</span>
        </div>

        <div className="h-6 w-px bg-gray-300" />

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={downloadPreview}>
            <Download className="w-4 h-4" />
            Preview
          </Button>
          <Button variant="accent" size="sm" onClick={downloadHighRes}>
            <Download className="w-4 h-4" />
            High-Res ($25)
          </Button>
        </div>
      </div>

      {/* Canvas Container */}
      <div className="border border-gray-200 rounded-lg shadow-lg overflow-hidden bg-white">
        <canvas ref={canvasRef} className="max-w-full" />
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Design Instructions:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Click and drag to move objects around the canvas</li>
          <li>• Use the corner handles to resize images and shapes</li>
          <li>• Double-click text to edit content</li>
          <li>• Your uploaded images are automatically added to the design</li>
          <li>• Preview shows watermarks - pay $25 for clean, high-resolution version</li>
        </ul>
      </div>
    </div>
  );
};

export default DesignCanvas;