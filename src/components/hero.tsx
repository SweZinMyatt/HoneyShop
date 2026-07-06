import Images from '#/lib/constant/images'
import { ButtonDefault } from './button'
import { MessageCircle } from "lucide-react"

function Hero() {
  return (
    <section className='w-full relative lg:mb-10 md:my-10'>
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
      <div className="flex md:flex-row flex-col justify-between items-center md:gap-30 gap-5 md:px-15 px-10 max-w-6xl mx-auto">
        <div className="space-y-3 md:w-[50%]">
          <p className="freshHoney">
            FRESH & SWEET AS HONEY.
          </p>
          <h1 className="honeyBee">
            HONEY<br></br>BEE
          </h1>
          <p className="lg:text-[16px] md:text-[12px] text-[10px]">
            Lorem ipsum dolor sit amet, sint nostrum mea ut, vel semper vidisse
            eu usu temporibus disputationi voluptatibus in ei est possit
            salutandi abhorrea acusa
          </p>
          <ButtonDefault label="view more" className="hover:text-hero lg:text-[14px] md:text-[10px] text-[8px] uppercase bg-hero rounded-none"/>
        </div>
        <div className='md:w-[50%]'>
          <img
            src={Images.Hero}
            alt="hero-image"
            className="lg:w-[400px] md:w-[300px] w-[200px]  lg:h-[500px] md:h-[200px] h-[150px]"
          ></img>
        </div>
      </div>
      <ButtonDefault label='Chat' className='hover:text-[#EE2852] lg:text-[14px] md:text-[10px] text-[7px] bg-[#EE2852] rounded-3xl absolute -bottom-5 right-7 md:px-2 px-1 lg:w-23 w-15 lg:h-10 h-6'><MessageCircle/></ButtonDefault>
    </section>
  )
}

export default Hero 
