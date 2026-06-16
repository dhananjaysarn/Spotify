function Services() {
  return (
    <div className="p-10 min-h-screen bg-[#121212] text-white">

      <h1 className="text-5xl font-bold mb-10 text-green-500">
        Our Services
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Music Streaming
          </h2>

          <p className="text-gray-300">
            Stream millions of songs from artists
            around the world anytime and anywhere.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Podcasts
          </h2>

          <p className="text-gray-300">
            Explore educational, entertainment,
            technology, and business podcasts.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Premium Plans
          </h2>

          <p className="text-gray-300">
            Enjoy ad-free music, unlimited skips,
            and high-quality audio.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Offline Downloads
          </h2>

          <p className="text-gray-300">
            Download your favorite songs and listen
            without an internet connection.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Personalized Playlists
          </h2>

          <p className="text-gray-300">
            Get playlists created specially based
            on your listening habits.
          </p>
        </div>

        <div className="bg-[#181818] p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-4">
            Multi Device Access
          </h2>

          <p className="text-gray-300">
            Access Spotify on mobile, tablet,
            desktop, smart TV, and web browsers.
          </p>
        </div>

      </div>

      <div className="mt-16">

        <h2 className="text-4xl font-bold mb-6">
          Premium Benefits
        </h2>

        <ul className="list-disc pl-8 text-gray-300 space-y-3">
          <li>Ad-free music listening.</li>
          <li>Offline song downloads.</li>
          <li>Unlimited skips.</li>
          <li>High quality audio streaming.</li>
          <li>Create and share playlists.</li>
          <li>Listen on multiple devices.</li>
        </ul>

      </div>

    </div>
  );
}

export default Services;