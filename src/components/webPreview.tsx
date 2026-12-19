interface WebPreviewProps {
  url: string;
}

const WebPreview = ({ url }: WebPreviewProps) => {
  return (
    <div className="w-full h-[600px] border border-gray-600 overflow-hidden">
      <iframe
        src={url}
        title="Podgląd strony internetowej"
        className="w-full h-full"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
  );
};

export default WebPreview;
