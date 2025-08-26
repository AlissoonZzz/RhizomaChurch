import Image from 'next/image';

interface SermonCardProps {
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  preacher: string;
}

const SermonCard: React.FC<SermonCardProps> = ({ videoUrl, thumbnailUrl, title, preacher }) => {
  return (
    <a 
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300"
    >
      <div className="relative w-full h-48">
        <Image 
          src={thumbnailUrl}
          alt={`Thumbnail para ${title}`}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-rhizoma-green mb-1 group-hover:text-rhizoma-gold transition-colors">{title}</h3>
        <p className="text-gray-600">{preacher}</p>
      </div>
    </a>
  );
};

export default SermonCard;
