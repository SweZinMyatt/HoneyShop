import Images from '#/lib/constant/images.ts'
import { ButtonDefault } from './button'

function SubscribeContainer() {
  return (
    <section className="w-full flex flex-col items-center">
      <div className="flex items-center gap-12 max-w-6xl mx-auto">
        <img src={Images.honey} alt="honey" className="size-[600px]" />

        <div className="max-w-[650px] space-y-5">
          <div>
            <h1 className="uppercase text-[48px] font-bold text-title leading-12">
              Newsletter Sign
              <br /> Up
            </h1>

            <p className="text-[18px] text-secondary">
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
              className="flex-1 border px-4 py-4"
            />

            <ButtonDefault
              label="ibe"
              className="flex flex-col bg-hero hover:text-[#C74817] uppercase text-center"
            >
              <p>subscr</p>
            </ButtonDefault>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col items-center space-y-3">
          <h1 className="font-bold text-[48px] text-title text-center uppercase leading-12">
            Types of
            <br /> honey
          </h1>
          <p className="text-[18px] text-secondary">
            Learn more about some of the products we take special pride in.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10">
          <div className="flex gap-10 items-center bg-[#FCFAF9]">
            <img src={Images.forest} alt="forest"></img>
            <div className="space-y-5">
              <div>
                <h1 className="uppercase font-bold text-title text-[24px] leading-7">
                  forest
                  <br /> honey
                </h1>
                <p className="text-[15px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase text-[13px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-10 items-center bg-[#FCFAF9]">
            <img src={Images.creamed} alt="forest"></img>
            <div className="space-y-5">
              <div>
                <h1 className="uppercase font-bold text-title text-[24px] leading-7">
                  Creamed
                  <br /> honey
                </h1>
                <p className="text-[15px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase text-[13px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-10 items-center bg-[#FCFAF9]">
            <img src={Images.meadow} alt="forest"></img>
            <div className="space-y-5">
              <div>
                <h1 className="uppercase font-bold text-title text-[24px] leading-7">
                  Meadow
                  <br /> honey
                </h1>
                <p className="text-[15px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase text-[13px] font-bold">
                  learn more
                </button>
              </div>
            </div>
          </div>

          <div className="flex  items-center bg-[#FCFAF9]">
            <img src={Images.liquid} alt="forest"></img>
            <div className="space-y-5">
              <div>
                <h1 className="uppercase font-bold text-title text-[24px] leading-7">
                  Liquid
                  <br /> honey
                </h1>
                <p className="text-[15px] text-primary">
                  Id fierent ullamcorper concludaturque mei. Sed summo admodum
                  honestatis ad Id fierent.
                </p>
              </div>

              <div>
                <button className="text-date uppercase text-[13px] font-bold">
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
