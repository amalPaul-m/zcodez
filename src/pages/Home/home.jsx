import BgAnimate from "../../assets/components/Animate/bgAnimate";
import Footer from '../../assets/components/Footer/footer'
import TextFade from "../../assets/components/Animate/text-fade.jsx";

export default function Home() {
  return (
    <div  className="bg-linear-to-r from-[#0b193e] to-[#371316] overflow-x-hidden">
      <BgAnimate />
      <TextFade />
      <Footer />
    </div>
  );
}

