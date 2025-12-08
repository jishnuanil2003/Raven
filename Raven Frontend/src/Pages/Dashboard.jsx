import HeroSection from "../Components/HeroSection";
import MovieRow from "../Components/MovieRow";
import Navbar from "../Components/Navbar";
import Footer from '../Components/Footer'
import poster1 from '../assets/boy-fantasy-world.jpg'
import poster2 from '../assets/portrait-mystical-leprechaun-character-surrounded-by-nature-vegetation.jpg'
import poster3 from '../assets/short-curly-black-hr-adventure-charatcter-illustration.jpg'


export default function Dashboard() {
  const continueWatching = [
    {
      title: "Midnight Mischief Squad",
      image: poster1,
      episode: "S1 · Ep-1",
      time: "30min 55sec",
    },
    {
      title: "Legends of the Emerald Mist",
      image: poster2,
      episode: "S1 · Ep-2",
      time: "30min 55sec",
    },
    {
      title: "Rise of The Last Guardian",
      image: poster3,
      episode: "S1 · Ep-3",
      time: "30min 55sec",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#000000] text-white px-6 py-4 overflow-hidden">
      <Navbar />
      <HeroSection />
      <MovieRow title="Newest Uploads" movies={continueWatching} />
      <MovieRow title="You Might Like" movies={continueWatching} />
      <Footer/>
    </div>
  )
}