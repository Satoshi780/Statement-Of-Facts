'use client';

import { useCallback, useState } from 'react';
import { useDropzone, type FileWithPath } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { UploadCloud, FileText, Loader2, Waves } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploaderProps {
  onFileSelect: (file: FileWithPath) => void;
  onExtract: () => void;
  file: FileWithPath | null;
  isLoading: boolean;
}

export function FileUploader({ onFileSelect, onExtract, file, isLoading }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: FileWithPath[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
      setIsDragging(false);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  });

  return (
    <div className="flex flex-col w-full gap-4">
      <div
        {...getRootProps()}
        className={cn(
          'flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200',
          isDragActive || isDragging 
            ? 'border-blue-400 bg-blue-50/50 shadow-lg scale-[1.02]' 
            : 'border-blue-200 hover:border-blue-300 hover:bg-blue-50/30'
        )}
      >
        <input {...getInputProps()} />
        {file ? (
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <FileText className="w-12 h-12 text-blue-600" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <p className="mt-3 font-semibold text-gray-800">{file.name}</p>
            <p className="text-sm text-gray-500">{Math.round(file.size / 1024)} KB</p>
            <p className="text-xs text-blue-600 mt-1">✓ File ready for extraction</p>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-3">
              <UploadCloud className="w-12 h-12 text-blue-500" />
              <Waves className="absolute -bottom-1 -right-1 w-6 h-6 text-cyan-500" />
            </div>
            <p className="font-semibold text-gray-700">
              <span className="text-blue-600">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-gray-500 mt-1">PDF or DOCX files only</p>
            <div className="flex items-center space-x-4 mt-3 text-xs text-gray-400">
              <span>📄 PDF</span>
              <span>📝 DOCX</span>
            </div>
          </div>
        )}
      </div>
      
      <Button 
        onClick={onExtract} 
        disabled={!file || isLoading} 
        size="lg"
        className={cn(
          "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-medium transition-all duration-200",
          !file && "opacity-50 cursor-not-allowed",
          isLoading && "animate-pulse"
        )}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Waves className="mr-2 h-4 w-4" />
            Extract Events
          </>
        )}
      </Button>
    </div>
  );
}
