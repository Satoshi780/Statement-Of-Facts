"use client";

import { useState } from 'react';
import type { FileWithPath } from 'react-dropzone';
import { useToast } from '@/hooks/use-toast';
import { getExtractedEvents } from '@/app/actions';
import { FileUploader } from '@/components/app/file-uploader';
import { EventsDisplay } from '@/components/app/events-display';
import { YoutubeEmbed } from '@/components/app/youtube-embed';
import { Loader2, ArrowLeft, Waves } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ExtractEventsFromDocumentOutput } from '@/ai/flows/extract-events-from-document';

type Status = 'idle' | 'reading' | 'processing' | 'success' | 'error';
type EventsData = ExtractEventsFromDocumentOutput['events'];

interface ExtractPageProps {
  onBackToWelcome: () => void;
}

export function ExtractPage({ onBackToWelcome }: ExtractPageProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [file, setFile] = useState<FileWithPath | null>(null);
  const [events, setEvents] = useState<EventsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileSelect = (selectedFile: FileWithPath) => {
    setFile(selectedFile);
  };

  const handleReset = () => {
    setStatus('idle');
    setFile(null);
    setEvents(null);
    setError(null);
  };

  const handleExtract = async () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload a document to extract events.',
      });
      return;
    }

    setStatus('reading');
    setError(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const documentDataUri = reader.result as string;
      if (!documentDataUri) {
        setError('Could not read the file. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('processing');
      const result = await getExtractedEvents({ documentDataUri });

      if (result.success && result.data) {
        setEvents(result.data.events);
        setStatus('success');
        toast({
          title: 'Extraction Successful',
          description: `Found ${result.data.events.length} events in your document.`,
        });
      } else {
        setError(result.error || 'An unknown error occurred.');
        setStatus('error');
        toast({
          variant: 'destructive',
          title: 'Extraction Failed',
          description: result.error || 'Could not process the document.',
        });
      }
    };
    reader.onerror = () => {
      setError('Failed to read the file.');
      setStatus('error');
      toast({
        variant: 'destructive',
        title: 'File Read Error',
        description: 'There was an issue reading your file.',
      });
    };
  };

  const renderContent = () => {
    switch (status) {
      case 'processing':
      case 'reading':
        return (
          <div className="flex flex-col items-center justify-center gap-6 text-center min-h-96">
            <div className="relative">
              <Loader2 className="w-16 h-16 animate-spin text-blue-600" />
              <div className="absolute inset-0 w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {status === 'reading' ? 'Reading your document...' : 'Analyzing content...'}
              </h2>
              <p className="text-lg text-gray-600 max-w-md">
                Our AI is diving deep into your document to extract key events. 
                This may take a moment.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-blue-600">
              <Waves className="w-5 h-5 animate-pulse" />
              <span className="text-sm font-medium">Processing...</span>
            </div>
          </div>
        );
      case 'success':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Extraction Complete</h2>
                <p className="text-gray-600">Your events have been successfully extracted!</p>
              </div>
              <Button onClick={onBackToWelcome} variant="outline" className="border-blue-200 text-blue-700">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
            <EventsDisplay
              fileName={file?.name || 'your document'}
              events={events || []}
              onReset={handleReset}
            />
          </div>
        );
      case 'error':
        return (
          <Card className="max-w-lg mx-auto border-red-200 bg-red-50/50">
            <CardHeader>
              <CardTitle className="text-red-800">Extraction Failed</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive" className="border-red-300 bg-red-100/50">
                <AlertDescription className="text-red-700">{error}</AlertDescription>
              </Alert>
              <div className="flex gap-3">
                <Button onClick={handleReset} variant="outline" className="border-blue-200 text-blue-700">
                  Try Again
                </Button>
                <Button onClick={onBackToWelcome} variant="outline" className="border-gray-200 text-gray-700">
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      case 'idle':
      default:
        return (
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Waves className="w-8 h-8 text-blue-600" />
                <h1 className="text-3xl font-bold text-gray-800">Document Event Extractor</h1>
              </div>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Upload your PDF or DOCX file below and let our AI extract all the events, 
                dates, and important information for you.
              </p>
            </div>

            {/* Main content */}
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <Card className="border-blue-200 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-gray-800 flex items-center space-x-2">
                      <Waves className="w-5 h-5 text-blue-600" />
                      <span>Upload Document</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FileUploader
                      onFileSelect={handleFileSelect}
                      onExtract={handleExtract}
                      file={file}
                      isLoading={status !== 'idle'}
                    />
                  </CardContent>
                </Card>

                {/* Instructions */}
                <Card className="border-cyan-200 bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-gray-800 text-lg">How it works</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">1</div>
                      <p>Upload your PDF or DOCX document using the upload area above</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600 font-bold text-xs">2</div>
                      <p>Click "Extract Events" to start the AI-powered analysis</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-xs">3</div>
                      <p>Review and export your extracted events in JSON or CSV format</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="border-teal-200 bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-gray-800">Demo Video</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <YoutubeEmbed youtubeUrl="https://youtu.be/RqXq3IbhAtg" />
                  </CardContent>
                </Card>

                {/* Features */}
                <Card className="border-blue-200 bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-gray-800 text-lg">Supported Features</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Automatic event detection and extraction</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span>Date and time parsing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span>Event description analysis</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Export to JSON and CSV formats</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Ocean wave decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Back button */}
        <div className="mb-8">
          <Button 
            onClick={onBackToWelcome} 
            variant="ghost" 
            className="text-blue-700 hover:bg-blue-50"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Welcome
          </Button>
        </div>

        {/* Main content */}
        {renderContent()}
      </div>
    </div>
  );
}
