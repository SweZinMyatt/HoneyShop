import Images from '#/lib/constant/images.ts'
import { ButtonDefault } from './button'

function SubscribeContainer() {
  return (
    <section className="w-full flex flex-col items-center">
      <div className="flex md:flex-row flex-col items-center md:gap-12 gap-6 max-w-6xl md:px-15 px-10 mx-auto mb-5">
        <img src={Images.honey} alt="honey" className="lg:size-[500px] md:size-[300px] w-[500px] h-[200px]" />

        <div className="space-y-6">
          <div>
            <h1 className="uppercase lg:text-[42px] md:text-[28px] text-[16px] font-bold text-title lg:leading-12 md:leading-7">
              Newsletter Sign
              <br /> Up
            </h1>

            <p className="lg:text-[18px] text-[12px] text-secondary">
              Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
              consectetur, adipisci velit, sed quia non numquam eius modi
              tempora incidunt ut labore et dolore magnam aliquam quaerat
              voluptatem dolores.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 border lg:px-4 md:px-2 px-1 lg:py-3 lg:placeholder:text-[16px] md:placeholder:text-[12px] placeholder:text-[10px]"
            />

            <ButtonDefault
              label="ibe"
              className="w-[20%] flex flex-col bg-hero text-[8px] lg:text-[12px] lg:leading-4 md:leading-1 leading-0 h-[26px] hover:text-[#C74817] uppercase text-center"
            >
              <p>subscr</p>
            </ButtonDefault>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center max-w-6xl mx-auto md:px-15 px-10 space-y-10 lg:mb-20 md:mb-10 mb-5">
        <div className="flex flex-col items-center space-y-3">
          <h1 className="font-bold lg:text-[42px] md:text-[28px] text-title text-center uppercase lg:leading-12 md:leading-7 leading-5">
            Types of
            <br /> honey
          </h1>
          <p className="lg:text-[18px] md:text-[16px] text-[12px] text-secondary">
            Learn more about some of the products we take special pride in.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 md:grid-cols-1 lg:gap-10 gap-5 md:gap-5">
          <div className="flex md:flex-row flex-col md:gap-5 gap-2 items-center bg-[#FCFAF9] p-5">
            <img src={Images.forest} alt="forest" className='lg:w-[156px] md:w-[120px] w-[100px] lg:h-[162px] md:h-[130px] h-[90px]'></img>
            <div className="lg:space-y-5 md:space-y-3 space-y-1">
              <div>
                <h1 className="uppercase font-bold text-title lg:text-[24px] md:text-[16px] lg:leading-7 leading-5">
                  forest
                  <br /> honey
                </h1>
                <p className="lg:text-[15px] text-[12px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase lg:text-[13px] text-[8px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex md:flex-row flex-col md:gap-5 gap-2 items-center bg-[#FCFAF9] p-5">
            <img src={Images.creamed} alt="forest" className='lg:w-[156px] md:w-[120px] w-[100px] lg:h-[162px] md:h-[130px] h-[90px]'></img>
            <div className="lg:space-y-5 md:space-y-3 space-y-1">
              <div>
                <h1 className="uppercase font-bold text-title lg:text-[24px] md:text-[16px] lg:leading-7 md:leading-5">
                  Creamed
                  <br /> honey
                </h1>
                <p className="lg:text-[15px] text-[12px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase lg:text-[13px] text-[8px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex md:flex-row flex-col md:gap-5 gap-2 items-center bg-[#FCFAF9] p-5">
            <img src={Images.meadow} alt="forest" className='lg:w-[156px] md:w-[120px] w-[100px] lg:h-[162px] md:h-[130px] h-[90px]'></img>
            <div className="lg:space-y-5 md:space-y-3 space-y-1">
              <div>
                <h1 className="uppercase font-bold text-title lg:text-[24px] md:text-[16px] lg:leading-7 md:leading-5">
                  Meadow
                  <br /> honey
                </h1>
                <p className="lg:text-[15px] text-[12px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase lg:text-[13px] text-[8px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex md:flex-row flex-col md:gap-5 gap-2 items-center bg-[#FCFAF9] p-5">
            <img src={Images.liquid} alt="forest" className='lg:w-[156px] md:w-[120px] w-[100px] lg:h-[162px] md:h-[130px] h-[90px]'></img>
            <div className="lg:space-y-5 md:space-y-3 space-y-1">
              <div>
                <h1 className="uppercase font-bold text-title lg:text-[24px] md:text-[16px] lg:leading-7 md:leading-5">
                  Liquid
                  <br /> honey
                </h1>
                <p className="lg:text-[15px] text-[12px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase lg:text-[13px] text-[8px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SubscribeContainer
