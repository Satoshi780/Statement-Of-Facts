"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, FileText, Zap, Waves, Anchor } from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
}

export function WelcomePage({ onGetStarted }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Ocean wave decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Waves className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">EventFlow</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Dive deep into your documents and surface with crystal-clear event insights
          </p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Hero content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Extract Events from
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                  {" "}Any Document
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Upload your PDF or DOCX files and let our AI-powered system automatically 
                identify and extract key events, dates, and descriptions with remarkable accuracy.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onGetStarted} 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 text-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-blue-200 text-blue-700 hover:bg-blue-50 px-8 py-3 text-lg"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Right side - Feature cards */}
          <div className="space-y-6">
            <Card className="border-blue-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-gray-800">Smart Document Processing</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Supports PDF and DOCX formats with intelligent text recognition and parsing.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-cyan-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-cyan-100 rounded-lg">
                    <Zap className="w-6 h-6 text-cyan-600" />
                  </div>
                  <CardTitle className="text-gray-800">AI-Powered Extraction</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Advanced AI algorithms identify events, dates, times, and descriptions automatically.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-teal-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    <Anchor className="w-6 h-6 text-teal-600" />
                  </div>
                  <CardTitle className="text-gray-800">Export & Share</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Export results as JSON or CSV for further analysis and integration.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
