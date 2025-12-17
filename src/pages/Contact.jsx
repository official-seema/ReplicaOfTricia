export default function Contact() {
  return (
    <div className="min-h-screen bg-[#eef8f5] px-6 py-20">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
        <h1 className="text-4xl font-bold text-teal-700 text-center">
          Contact Us
        </h1>

        <form className="mt-8 space-y-6">
          <input
            type="text"
            placeholder="Seema"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            placeholder="seemasep.kushwaha@gmail.com"
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="HAPPY JOURNEY"
            className="w-full p-3 border rounded-lg h-32"
          ></textarea>

          <button className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
