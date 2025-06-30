import React, { useState } from "react";

const About = () => {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center relative overflow-hidden">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
          About Me
        </h1>
        <div className="flex justify-center gap-6 mt-6">
          <button
            onClick={() => setShowDetails(true)}
            className={`px-6 py-2 rounded-full font-semibold transition-all transform duration-300 ${
              showDetails ? "bg-white text-black" : "border border-white text-white"
            }`}
          >
            My Story
          </button>
          <button
            onClick={() => setShowDetails(false)}
            className={`px-6 py-2 rounded-full font-semibold transition-all transform duration-300 ${
              !showDetails ? "bg-white text-black" : "border border-white text-white"
            }`}
          >
            My Passions
          </button>
        </div>
      </div>

      {showDetails ? (
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
          {/* Decorative squares behind image */}
          <div className="relative w-full h-[450px]">
            <div className="absolute -top-12 -left-12 w-16 h-16 bg-fuchsia-500 rounded-lg opacity-80 z-0"></div>
            <div className="absolute -bottom-12 left-14 w-10 h-10 bg-orange-400 rounded-md opacity-85 z-0"></div>
            <div className="absolute -right-6 top-14 w-6 h-6 bg-teal-400 rounded-sm opacity-95 z-0"></div>

            {/* Curvy arrow */}
            <svg
              className="absolute top-12 right-[-40px] w-28 h-28 z-0"
              viewBox="0 0 100 100"
              fill="none"
            >
              <path
                d="M10,90 Q50,-10 90,90"
                stroke="white"
                strokeWidth="3"
                fill="transparent"
                markerEnd="url(#arrowhead)"
              />
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="0"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="white" />
                </marker>
              </defs>
            </svg>

            <img
              src="/images/dikshyaa.jpeg"
              alt="Dikshya Khanal"
              className="relative z-10 w-full h-full object-cover rounded-[2rem] border-[3px] border-white/30 shadow-2xl"
            />
          </div>

          <div className="text-left">
            <h2 className="text-3xl font-semibold text-fuchsia-400 mb-4">
              Dikshya Khanal
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate and self-reflective individual, always seeking
              growth through empathy and emotional balance. I value deep
              connections and take pride in helping those I care about flourish
              in their own journeys.
            </p>
            <p className="text-lg text-gray-300 mt-4 leading-relaxed">
              With curiosity and patience, I explore life creatively — both in
              design and in conversation. Whether it’s supporting friends or
              building something meaningful, I lead with heart.
            </p>
          </div>
        </div>
      ) : (
        <div className="max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mt-8">
          {/* Creative Coding */}
          <div className="bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-500 p-8 rounded-2xl text-center border border-white/30 hover:scale-105 transition-all transform duration-300 shadow-xl">
            <img
              src="https://www.shutterstock.com/image-photo/igniting-innovation-harnessing-power-coding-600nw-2425426569.jpg"
              alt="Creative Coding"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-white mb-2">
              Creative Coding
            </h3>
            <p className="text-gray-200 mt-2">
              Building web experiences fuels my curiosity. Always learning,
              always evolving.
            </p>
          </div>

          {/* Books & Ideas */}
          <div className="bg-gradient-to-br from-pink-500 via-purple-400 to-red-500 p-8 rounded-2xl text-center border border-white/30 hover:scale-105 transition-all transform duration-300 shadow-xl">
            <img
              src="https://burst.shopifycdn.com/photos/person-holds-a-book-over-a-stack-and-turns-the-page.jpg"
              alt="Reading"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-white mb-2">
              Exploring Ideas
            </h3>
            <p className="text-gray-200 mt-2">
              Books are my soul food. I get lost in stories, growth, and the
              beauty of words.
            </p>
          </div>

          {/* Travel */}
          <div className="bg-gradient-to-br from-pink-500 via-purple-400 to-red-500 p-8 rounded-2xl text-center border border-white/30 hover:scale-105 transition-all transform duration-300 shadow-xl">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxTVW7qIPLFJ_alveDA1xU-P0mGXH0CF98Fw&s"
              alt="Traveling"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-white mb-2">
              Wandering the World
            </h3>
            <p className="text-gray-200 mt-2">
              Each trip rewrites me. New places, people, and perspectives — I
              crave that growth.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
