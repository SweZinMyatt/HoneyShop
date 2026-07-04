import Images from '#/lib/constant/images'
import { ButtonDefault } from './button'
import { MessageCircle } from "lucide-react"

function Hero() {
  return (
    <section className='w-full relative'>
        <img src={Images.image1} alt="leave" className="image1"></img>
        <img src={Images.image3} alt="flower" className='image3'></img>
        <img src={Images.image2} alt="honey-pure" className='image2'></img>
        <img src={Images.image4} alt="right-flower" className='image4'></img>
        <img src={Images.image5} alt="top-dashline" className='image5'></img>
        <img src={Images.image6} alt="left-dashline" className='image6'></img>
        <img src={Images.image7} alt="bee" className='image7'></img>
        <img src={Images.image8} alt="bee" className='image8'></img>
        <img src={Images.image9} alt="bee" className='image9'></img>
        <img src={Images.image10} alt="bee" className='image10'></img> 
        <img src={Images.image11} alt="bee" className='image11'></img> 
      <div className="flex items-center gap-30 max-w-6xl mx-auto">
        <div className="space-y-3">
          <p className="freshHoney">
            FRESH & SWEET AS HONEY.
          </p>
          <h1 className="honeyBee">
            HONEY<br></br>BEE
          </h1>
          <p className="w-[500px]">
            Lorem ipsum dolor sit amet, sint nostrum mea ut, vel semper vidisse
            eu usu temporibus disputationi voluptatibus in ei est possit
            salutandi abhorrea acusa
          </p>
          <ButtonDefault label="view more" className="hover:text-hero uppercase bg-hero rounded-none"/>
        </div>
        <div>
          <img
            src={Images.Hero}
            alt="hero-image"
            className="w-[400px] h-[500px]"
          ></img>
        </div>
      </div>
      <ButtonDefault label='Chat' className='hover:text-[#EE2852] bg-[#EE2852] rounded-3xl absolute -bottom-5 right-7 px-2 w-23 h-10'><MessageCircle/></ButtonDefault>
    </section>
  )
}

export default Hero 
