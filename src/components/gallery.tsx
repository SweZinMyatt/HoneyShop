import Images from '#/lib/constant/images.ts'

function Gallery() {
  return (
    <section className='w-full  flex flex-col items-center'>  
        <div className='flex max-w-6xl mx-auto gap-20 relative'>
            <p className='absolute -top-6 left-60 size-15 rounded-full bg-honey text-white flex items-center justify-center font-bold'><img src={Images.nine} alt="nine"></img></p>
            <img src={Images.julia} alt='Julia' className='w-[300px]'></img>
            <div className='py-10'>
                <p className='italic text-[26px] text-primary'>"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi."</p>
                <h2 className='font-bold text-[22px] text-title leading-7'>Julia<br/> Klein</h2>
                <span className='text-[13px] text-date'>BioloGist</span>
            </div>
        </div>
        <div className='flex flex-col items-center space-y-4 max-w-6xl mx-auto'>
            <h1 className='text-[48px] font-bold text-title leading-10 text-center'>Our<br/> Gallery</h1>
            <p className='w-[600px] text-[18px] text-secondary text-center'>Mellifera is a true beehive of activity! Check out the latest news and events in our image gallery and see for yourself.</p>
            <div className='grid grid-cols-3 gap-4 my-5'>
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