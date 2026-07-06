import Images from '#/lib/constant/images'
import { ChevronRight } from 'lucide-react'

function Container() {
  return (

      <section className="max-w-6xl mx-auto md:px-15 px-10 flex md:flex-row flex-col  items-start lg:gap-30 md:gap-10 md:mb-10 mb-5 xl:mt-0 md:mt-5 mt-10">
        <div className="flex-1">
          <div className="relative">
            <img
              src={Images.mission}
              alt="mission"
              className="lg:w-[650px] md:w-[550px] w-[400px]"
            />

            <button className="nextBtn">
              <ChevronRight className="text-date" />
            </button>
          </div>

          <div className="mt-8">
            <h1 className="title">
              Our
              <br />
              Mission
            </h1>
            <div>
              <div className="mt-6 space-y-4 lg:text-[16px] md:text-[12px] text-[10px] text-primary md:leading-7 leading-4">
                <p>
                  The bees live as they naturally would and their benefits reach
                  more people. Our goal is to raise {''}
                  <b>San Diego's bee population</b> throughout the city and at
                  the same time, <b>spread awareness among the community.</b>
                </p>

                <p>
                  Our hope is that these backyard hives will facilitate a
                  dialogue among neighbours, friends, family and the community
                  at large about the huge importance of bees.
                </p>
              </div>
              <img src={Images.sign} alt="sign" className="md:size-25 size-15"></img>
            </div>
          </div>
        </div>
        <div className="md:w-[40%] bg-white lg:p-6 md:p-2 p-4 relative">
          <h2 className="news">
            New
            <br className='hidden md:block'/>s
          </h2>

          <div className="lg:space-y-6 md:space-y-4 space-y-3">
            <div>
              <span className="date">May 14, 2020</span>

              <h3 className="newsTitle">
                Sweet Honey Packs Fresh Raw And Unfiltered
              </h3>

              <p className="desc">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur officia deserunt.
              </p>
            </div>

            <div>
              <span className="date">May 14, 2020</span>

              <h3 className="newsTitle">
                Raw Bee Honey Products And Beekeeping
              </h3>

              <p className="desc">
                Dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident sunt in culpa.
              </p>
            </div>

            <div>
              <span className="date">May 13, 2020</span>

              <h3 className="newsTitle">
                Bees – Honey Bees And Beekeeping Online Guide
              </h3>

              <p className="desc">
                Voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>
          </div>
          <img src={Images.image12} alt="image12" className="bee"></img>
          <button className="showBtn">Show More News</button>
        </div>
        
      </section>
  
  )
}

export default Container
