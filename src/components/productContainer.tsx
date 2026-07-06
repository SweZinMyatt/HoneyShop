import Images from '#/lib/constant/images.ts'
import { ButtonDefault } from './button'

function ProductContainer() {
  return (
    <section className="w-full flex items-center lg:mb-30 md:mb-10 mb-5">
        
      <div className="flex md:px-15 px-10 flex-col items-center space-y-3 max-w-6xl mx-auto">
        <h1 className="product-title">
          Our
          <br /> product
        </h1>
        <p className="product-desc">
          Check out our online shop for cute bee-themed apparel, unique bee
          suits, educational tools, gift certificates and more.
        </p>
        <div className="honey-container">
          <div className="honey-card">
            <div className="honey-img">
              <img src={Images.heather} alt="healther honey" className='size-[150px] md:size-[189px] lg:size-[274px]'></img>
              <h1 className="honey-title">
                Heather
                <br /> Honey
              </h1>
              <p className="price">$10.00</p>
              <p className="honey-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt.
              </p>
            </div>

            <button className="cart-btn">
              <img src={Images.vector} alt="cart" className="xl:size-4 md:size-3 size-2"></img>Add
              to Cart
            </button>
          </div>
          <div className="honey-card relative">
            <ButtonDefault label='New' className='lg:text-[14px] md:text-[10px] text-[8px] hover:text-date bg-date absolute md:top-5 md:right-10 right-20 lg:w-10 md:w-5 w-4 lg:h-5 md:h-3'></ButtonDefault>
            <div className="honey-img">
              <img src={Images.jarrah} alt="Jarrah honey" className='size-[150px] md:size-[189px] lg:size-[274px]'></img>
              <h1 className="honey-title">
                Jarrah
                <br /> Honey
              </h1>
              <p className="price">$10.00</p>
              <p className="honey-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt.
              </p>
            </div>
            <button className="cart-btn">
              <img src={Images.vector} alt="cart" className="xl:size-4 md:size-3"></img>Add
              to Cart
            </button>
          </div>
          <div className="honey-card">
            <div className="honey-img">
              <img src={Images.linden} alt="Linden honey" className='size-[150px] md:size-[189px] lg:size-[274px]'></img>
              <h1 className="honey-title">
                Linden
                <br /> Honey
              </h1>
              <p className="price">$20.00</p>
              <p className="honey-desc">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt.
              </p>
            </div>
            <button className="cart-btn">
              <img src={Images.vector} alt="cart" className="xl:size-4 md:size-3"></img>Add
              to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductContainer
