# EventSage

An AI-powered document event extraction platform built with Next.js and Google AI.

## Features

- 📄 **Document Upload**: Support for PDF, DOCX, and image files
- 🤖 **AI Event Extraction**: Extract structured event data using Google AI Gemini
- 📊 **Event Visualization**: Display extracted events in a clean, organized table
- 📱 **Responsive Design**: Modern UI with dark theme and mobile-first approach
- 🔄 **Real-time Processing**: Fast document processing with progress indicators

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI
- **AI**: Google AI (Gemini 2.5 Flash) via Genkit
- **Forms**: React Hook Form with Zod validation

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   # Add your Google AI API key
   GOOGLE_AI_API_KEY=your_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:9002](http://localhost:9002) in your browser.

## Usage

1. Upload a document (PDF, DOCX, or image)
2. The AI will analyze and extract events
3. View the structured event data in the table
4. Export data if needed

