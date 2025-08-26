interface EventCardProps {
  date: string;
  title: string;
  description: string;
}

const EventCard: React.FC<EventCardProps> = ({ date, title, description }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 text-center transform hover:-translate-y-2 transition-transform duration-300">
      <div className="text-rhizoma-gold font-bold text-lg mb-2">{date}</div>
      <h3 className="text-2xl font-bold text-rhizoma-green mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default EventCard;
