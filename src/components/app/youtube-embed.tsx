interface YoutubeEmbedProps {
  youtubeUrl: string;
}

export function YoutubeEmbed({ youtubeUrl }: YoutubeEmbedProps) {
  let videoId = '';
  try {
    const url = new URL(youtubeUrl);
    if (url.hostname === 'youtu.be') {
      videoId = url.pathname.slice(1);
    } else if (url.hostname === 'www.youtube.com' || url.hostname === 'youtube.com') {
      videoId = url.searchParams.get('v') || '';
    }
  } catch (error) {
    console.error('Invalid YouTube URL:', error);
    return null;
  }
  
  if (!videoId) {
    return (
      <div className="aspect-video w-full max-w-lg overflow-hidden rounded-lg border border-red-200 bg-red-50 flex items-center justify-center">
        <p className="text-red-600">Invalid YouTube URL provided.</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full max-w-lg overflow-hidden rounded-lg shadow-lg border border-blue-200 bg-white">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}
