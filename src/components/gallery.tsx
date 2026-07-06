import Images from '#/lib/constant/images.ts'

function Gallery() {
  return (
    <section className='w-full  flex flex-col items-cente'>  
        <div className='flex md:flex-row flex-col max-w-6xl mx-auto md:gap-20 gap-5 md:px-15 px-10 relative'>
            <p className='absolute lg:-top-5 md:top-2 -top-2 lg:left-60 md:left-55 right-30 lg:size-15 md:size-12 size-8 rounded-full bg-honey text-white flex items-center justify-center font-bold'><img src={Images.nine} alt="nine" className='lg:w-[45px] md:w-[25px] w-[15px] lg:h-[36px] md:h-[20px] h-[10px]'></img></p>
            <img src={Images.julia} alt='Julia' className='lg:w-[300px] md:w-[200px] w-[350px] md:h-[252px] h-[200px]'></img>
            <div className='md:py-10 py-2'>
                <p className='italic lg:text-[24px] md:text-[18px] text-[16px] text-primary'>"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi."</p>
                <h2 className='font-bold lg:text-[22px] md:text-[16px] text-[12px] text-title lg:leading-7 md:leading-5 leading-4'>Julia<br/> Klein</h2>
                <span className='lg:text-[13px] md:text-[10px] text-[8px] text-date'>BioloGist</span>
            </div>
        </div>
        <div className='flex flex-col items-center space-y-4 md:px-15 px-10 max-w-6xl mx-auto lg:mt-15 md:mt-10 mt-5'>
            <h1 className='lg:text-[36px] md:text-[28px] text-[16px] font-bold text-title lg:leading-12 md:leading-7 leading-5 text-center'>Our<br/> Gallery</h1>
            <p className='md:w-[600px] lg:text-[18px] md:text-[16px] text-[12px] text-secondary text-center'>Mellifera is a true beehive of activity! Check out the latest news and events in our image gallery and see for yourself.</p>
            <div className='grid md:grid-cols-3 grid-cols-2 gap-4 my-5'>
                <img src={Images.gallery1} alt='galleryOne'></img>
                <img src={Images.gallery2} alt='galleryTwo'></img>
                <img src={Images.gallery3} alt='galleryThree'></img>
                <img src={Images.gallery4} alt='galleryFour'></img>
                <img src={Images.gallery5} alt='galleryFive'></img>
                <img src={Images.gallery6} alt='gallerySix'></img>
            </div>
        </div>
        
    </section>
  )
}

export default Gallery