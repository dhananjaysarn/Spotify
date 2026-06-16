function About() {
  return (
    <div className="p-10 min-h-screen bg-[#121212] text-white">

      <h1 className="text-5xl font-bold mb-8 text-green-500">
        About Spotify
      </h1>

      <p className="text-lg text-gray-300 leading-8 mb-8">
        Spotify is one of the world's leading digital music,
        podcast, and audio streaming platforms. Founded in
        2006, Spotify provides access to millions of songs,
        podcasts, and audio content from creators across
        the globe.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mb-12">

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-3xl font-bold text-green-500 mb-3">
            600M+
          </h2>
          <p className="text-gray-300">
            Active users worldwide using Spotify every month.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-3xl font-bold text-green-500 mb-3">
            100M+
          </h2>
          <p className="text-gray-300">
            Songs available from artists around the world.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-3xl font-bold text-green-500 mb-3">
            180+
          </h2>
          <p className="text-gray-300">
            Countries where Spotify services are available.
          </p>
        </div>

      </div>

      <h2 className="text-4xl font-bold mb-4">
        Our Mission
      </h2>

      <p className="text-gray-300 leading-8 mb-10">
        Our mission is to unlock the potential of human
        creativity by giving millions of artists the
        opportunity to live from their art while giving
        billions of fans the opportunity to enjoy and
        be inspired by it.
      </p>

      <h2 className="text-4xl font-bold mb-4">
        Why Choose Spotify?
      </h2>

      <ul className="list-disc pl-8 text-gray-300 space-y-3">
        <li>High quality music streaming.</li>
        <li>Millions of songs and podcasts.</li>
        <li>Personalized recommendations.</li>
        <li>Offline listening support.</li>
        <li>Available on all devices.</li>
        <li>User-friendly interface.</li>
      </ul>

    </div>
  );
}

export default About;