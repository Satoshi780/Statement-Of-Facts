"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ArrowLeft, Download, FileJson2, FileSpreadsheet, Waves, Calendar, Clock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ExtractEventsFromDocumentOutput } from '@/ai/flows/extract-events-from-document';

type Event = ExtractEventsFromDocumentOutput['events'][0];

interface EventsDisplayProps {
  fileName: string;
  events: Event[];
  onReset: () => void;
}

export function EventsDisplay({ fileName, events, onReset }: EventsDisplayProps) {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const downloadFile = (content: string, fileName: string, contentType: string) => {
    const a = document.createElement('a');
    const file = new Blob([content], { type: contentType });
    a.href = URL.createObjectURL(file);
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const handleExport = (format: 'json' | 'csv') => {
    const baseFileName = fileName.split('.').slice(0, -1).join('.');
    if (format === 'json') {
      const jsonContent = JSON.stringify(events, null, 2);
      downloadFile(jsonContent, `${baseFileName}_events.json`, 'application/json');
    } else if (format === 'csv') {
      if (events.length === 0) return;
      const headers = Object.keys(events[0]);
      const csvRows = [
        headers.join(','),
        ...events.map(row =>
          headers
            .map(fieldName => JSON.stringify((row as any)[fieldName], (key, value) => value === null ? '' : value))
            .join(',')
        )
      ].join('\n');
      downloadFile(csvRows, `${baseFileName}_events.csv`, 'text/csv');
    }
  };

  return (
    <Card className="border-blue-200 bg-white/90 backdrop-blur-sm shadow-lg">
      <CardHeader className="flex-row items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-200">
        <div className="space-y-1.5">
          <CardTitle className="text-gray-800 flex items-center space-x-2">
            <Waves className="w-5 h-5 text-blue-600" />
            <span>Extracted Events</span>
          </CardTitle>
          <p className="text-sm text-gray-600">Found {events.length} events in your document.</p>
        </div>
        <div className="flex items-center gap-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                <Download className="mr-2 h-4 w-4" /> Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="border-blue-200">
              <DropdownMenuItem onClick={() => handleExport('json')} className="text-blue-700">
                <FileJson2 className="mr-2 h-4 w-4" /> JSON
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport('csv')} className="text-blue-700">
                <FileSpreadsheet className="mr-2 h-4 w-4" /> CSV
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={onReset} variant="ghost" className="text-blue-700 hover:bg-blue-50">
            <ArrowLeft className="mr-2 h-4 w-4" /> Start Over
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="border border-blue-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-blue-50/50">
              <TableRow className="border-blue-200 hover:bg-blue-50/30">
                <TableHead className="text-blue-800 font-semibold">Start Date</TableHead>
                <TableHead className="text-blue-800 font-semibold">Start Time</TableHead>
                <TableHead className="text-blue-800 font-semibold">End Date</TableHead>
                <TableHead className="text-blue-800 font-semibold">End Time</TableHead>
                <TableHead className="text-blue-800 font-semibold">Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.length > 0 ? (
                events.map((event, index) => (
                  <TableRow 
                    key={index} 
                    onClick={() => setSelectedEvent(event)} 
                    className="cursor-pointer border-blue-100 hover:bg-blue-50/50 transition-colors"
                  >
                    <TableCell className="font-medium text-gray-800">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>{event.startDate || 'N/A'}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-cyan-500" />
                        <span>{event.startTime || 'N/A'}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-800">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>{event.endDate || 'N/A'}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-700">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-cyan-500" />
                        <span>{event.endTime || 'N/A'}</span>
                      </div>
                    </TableCell>
                    <TableCell className="truncate max-w-sm text-gray-700">{event.description}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow className="border-blue-100">
                  <TableCell colSpan={5} className="h-24 text-center text-gray-500">
                    <div className="flex flex-col items-center space-y-2">
                      <Waves className="w-8 h-8 text-blue-300" />
                      <span>No events found in this document.</span>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog open={!!selectedEvent} onOpenChange={(isOpen) => !isOpen && setSelectedEvent(null)}>
        <DialogContent className="sm:max-w-lg border-blue-200 bg-white/95 backdrop-blur-sm">
          <DialogHeader className="border-b border-blue-200 pb-4">
            <DialogTitle className="text-gray-800 flex items-center space-x-2">
              <Waves className="w-5 h-5 text-blue-600" />
              <span>Event Details</span>
            </DialogTitle>
          </DialogHeader>
          {selectedEvent && (
            <div className="mt-4 space-y-6 text-sm">
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="font-semibold text-blue-700 mb-1 flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Start Date</span>
                        </h3>
                        <p className="text-gray-800">{selectedEvent.startDate || 'Not available'}</p>
                    </div>
                     <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                        <h3 className="font-semibold text-cyan-700 mb-1 flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>Start Time</span>
                        </h3>
                        <p className="text-gray-800">{selectedEvent.startTime || 'Not available'}</p>
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="font-semibold text-blue-700 mb-1 flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>End Date</span>
                        </h3>
                        <p className="text-gray-800">{selectedEvent.endDate || 'Not available'}</p>
                    </div>
                     <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
                        <h3 className="font-semibold text-cyan-700 mb-1 flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>End Time</span>
                        </h3>
                        <p className="text-gray-800">{selectedEvent.endTime || 'Not available'}</p>
                    </div>
                </div>
                 <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
                    <h3 className="font-semibold text-teal-700 mb-2 flex items-center space-x-2">
                      <Waves className="w-4 h-4" />
                      <span>Description</span>
                    </h3>
                    <DialogDescription className="text-base text-gray-800 leading-relaxed">
                      {selectedEvent.description}
                    </DialogDescription>
                </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
