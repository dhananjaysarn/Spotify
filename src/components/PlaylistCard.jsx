function PlaylistCard({ title }) {

  const images = {
    "Top Hits":
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",

    "Workout":
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",

    "Chill Mix":
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d",

    "Party Mix":
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3",

    "Trending":
      "https://images.unsplash.com/photo-1501612780327-45045538702b",

    "Focus":
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  };

  return (
    <div className="bg-[#181818] p-5 rounded-xl hover:bg-[#282828] transition hover:scale-105">

      <img
        src={images[title]}
        alt={title}
        className="w-full h-52 object-cover rounded-lg mb-4"
      />

      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="text-gray-400 mt-2">
        Best playlist collection for music lovers.
      </p>

    </div>
  );
}

export default PlaylistCard;