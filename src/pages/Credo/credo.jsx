import BgAnimate from "../../assets/components/Animate/bgAnimate";
const Credo = () => {
    return (
        <div className="relative min-h-screen bg-linear-to-r from-[#0b193e] to-[#371316] overflow-hidden">

  {/* Background Animation */}
  <div className="absolute inset-0">
    <BgAnimate />
  </div>

  {/* Content */}
  <div className="relative z-10 min-h-screen flex items-center">
    
    {/* Left Spacer */}
    <div className="w-1/2 hidden md:block"></div>

    {/* Right Content */}
    <div className="w-full md:w-1/2 px-8 md:px-16 text-white">
      <h2 className="text-4xl md:text-5xl font-semibold mb-6">
        Credo
      </h2>

      <p className="text-gray-300 text-lg leading-relaxed max-w-md">
        We believe in building meaningful digital experiences that combine
        design, performance, and technology to create real impact.
      </p>
    </div>

  </div>
</div>


    );
};
export default Credo;