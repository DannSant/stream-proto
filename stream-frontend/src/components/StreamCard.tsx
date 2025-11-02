interface StreamCardProps {
  id: string;
  title: string;
  streamKey: string;
  thumbnailUrl?: string;
}

export default function StreamCard({ id, title, streamKey, thumbnailUrl }: StreamCardProps) {
  const image = thumbnailUrl || "https://placehold.co/600x350?text=Live+Stream";

  return (
    <a
      href={`/stream/${streamKey}`}
      className="bg-gray-800 rounded-lg overflow-hidden shadow hover:shadow-xl transition"
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    </a>
  );
}
