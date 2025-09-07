import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface UploadedImage {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
}

interface ImageUploadProps {
  onImagesUploaded: (images: UploadedImage[]) => void;
  maxFiles?: number;
}

const ImageUpload = ({ onImagesUploaded, maxFiles = 5 }: ImageUploadProps) => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newImages: UploadedImage[] = acceptedFiles.map(file => ({
      id: `img-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: file.size
    }));

    const allImages = [...uploadedImages, ...newImages];
    
    if (allImages.length > maxFiles) {
      toast({
        title: "Too many files",
        description: `Maximum ${maxFiles} images allowed`,
        variant: "destructive",
      });
      return;
    }

    setUploadedImages(allImages);
    onImagesUploaded(allImages);
    
    toast({
      title: "Images uploaded!",
      description: `${newImages.length} image(s) added successfully`,
    });
  }, [uploadedImages, onImagesUploaded, maxFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: maxFiles - uploadedImages.length,
    disabled: uploadedImages.length >= maxFiles
  });

  const removeImage = (id: string) => {
    const filtered = uploadedImages.filter(img => img.id !== id);
    setUploadedImages(filtered);
    onImagesUploaded(filtered);
    
    toast({
      title: "Image removed",
      description: "Image has been removed from your design",
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragActive 
            ? 'border-primary bg-primary/5 scale-105' 
            : uploadedImages.length >= maxFiles
            ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
            : 'border-gray-300 hover:border-primary hover:bg-primary/5'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
            isDragActive ? 'bg-primary text-white' : 'bg-gray-100'
          }`}>
            <Upload className="w-8 h-8" />
          </div>
          
          {uploadedImages.length >= maxFiles ? (
            <div>
              <p className="text-gray-500 font-medium">Maximum images reached</p>
              <p className="text-sm text-gray-400">Remove an image to upload more</p>
            </div>
          ) : isDragActive ? (
            <div>
              <p className="text-primary font-medium">Drop your images here!</p>
              <p className="text-sm text-muted-foreground">We'll add them to your design</p>
            </div>
          ) : (
            <div>
              <p className="text-foreground font-medium">
                Drag & drop your images here, or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports JPEG, PNG, GIF, WebP • Max {maxFiles} images • Up to 10MB each
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Uploaded Images Preview */}
      {uploadedImages.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Uploaded Images ({uploadedImages.length}/{maxFiles})</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {uploadedImages.map((image) => (
              <div key={image.id} className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                {/* Image overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                
                {/* Remove button */}
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-2 right-2 w-6 h-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeImage(image.id)}
                >
                  <X className="w-3 h-3" />
                </Button>
                
                {/* Image info */}
                <div className="p-3">
                  <p className="text-sm font-medium text-foreground truncate">{image.name}</p>
                  <p className="text-xs text-muted-foreground">{formatFileSize(image.size)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;