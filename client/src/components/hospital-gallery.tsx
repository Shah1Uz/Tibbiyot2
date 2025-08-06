import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Hospital } from "@shared/schema";

interface HospitalGalleryProps {
  hospital: Hospital | null;
  isOpen: boolean;
  onClose: () => void;
}

export function HospitalGallery({ hospital, isOpen, onClose }: HospitalGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!hospital || !hospital.images || hospital.images.length === 0) {
    return null;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === hospital.images!.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? hospital.images!.length - 1 : prev - 1
    );
  };

  const selectImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-black/90">
        <DialogTitle className="sr-only">{hospital?.name} Gallery</DialogTitle>
        <div className="relative">
          {/* Close Button */}
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 z-10 text-white hover:text-gray-300 bg-black/50 rounded-full p-2"
          >
            <X className="w-6 h-6" />
          </Button>
          
          {/* Gallery Content */}
          <div className="bg-white dark:bg-dark-200 rounded-lg overflow-hidden">
            <div className="relative">
              {/* Main Image */}
              <img
                src={hospital.images[currentImageIndex]}
                alt={`${hospital.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-80 lg:h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500';
                }}
              />
              
              {/* Navigation Arrows */}
              {hospital.images.length > 1 && (
                <>
                  <Button
                    onClick={prevImage}
                    variant="ghost"
                    size="sm"
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    onClick={nextImage}
                    variant="ghost"
                    size="sm"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </>
              )}
              
              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {hospital.images.length}
              </div>
            </div>
            
            {/* Thumbnail Strip */}
            {hospital.images.length > 1 && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex space-x-3 overflow-x-auto">
                  {hospital.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${hospital.name} thumbnail ${index + 1}`}
                      className={`w-16 h-10 object-cover rounded cursor-pointer border-2 transition-all duration-200 ${
                        index === currentImageIndex
                          ? 'border-primary'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'
                      }`}
                      onClick={() => selectImage(index)}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=60';
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {/* Hospital Info */}
            <div className="p-4 bg-gray-50 dark:bg-dark-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {hospital.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {hospital.description || 'Modern medical facility with state-of-the-art equipment and experienced healthcare professionals.'}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
