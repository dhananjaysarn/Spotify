function Contact() {
  return (
    <section
      id="contact"
      className="p-10"
    >

      <h2 className="text-5xl font-bold mb-8">
        Contact Us
      </h2>

      <form className="max-w-xl">

        <input
          type="text"
          placeholder="Name"
          className="w-full p-3 rounded text-white mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded text-white mb-4"
        />

        <textarea
          rows="5"
          placeholder="Message"
          className="w-full p-3 rounded text-white mb-4"
        ></textarea>

        <button
          className="bg-green-500 px-6 py-3 rounded"
        >
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;