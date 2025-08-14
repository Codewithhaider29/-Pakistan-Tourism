import video from "../../assets/video.mp4";

const HeroSection = () => {
    return (
      <div className="relative w-full h-screen overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
        >
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
  
        {/* Overlay Content */}
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex flex-col items-center justify-center text-white text-center p-6">
          <h1 className="text-5xl md:text-6xl font-bold">
            Explore the Beauty of Pakistan 🇵🇰
          </h1>
          <p className="text-xl md:text-2xl mt-4 max-w-2xl">
            Discover breathtaking landscapes, historical sites, and vibrant cultures.
          </p>
          <a
            href="/destinations"
            className="mt-6 bg-[#FFD700] text-[#006400] px-6 py-3 rounded-lg font-semibold text-lg hover:bg-white transition"
          >
            Start Your Journey
          </a>
        </div>
      </div>
    );
  };
  
  export default HeroSection;
  