import PlaylistCard from "../components/PlaylistCard";

function Home() {

  const playlists = [
    "Top Hits",
    "Workout",
    "Chill Mix",
    "Party Mix",
    "Trending",
    "Focus"
  ];

  return (
    <div className="p-10">

      <h1 className="text-6xl font-bold mb-10">
        Welcome To Spotify
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {playlists.map((item,index)=>(
          <PlaylistCard
            key={index}
            title={item}
          />
        ))}

      </div>

    </div>
  );
}

export default Home;