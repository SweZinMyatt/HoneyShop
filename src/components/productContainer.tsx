import Images from '#/lib/constant/images.ts'
import { ButtonDefault } from './button'

function ProductContainer() {
  return (
    <section className="w-full flex items-center lg:mb-30 md:mb-10">
        
      <div className="flex md:px-15 flex-col items-center space-y-3 max-w-6xl mx-auto">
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
              <img src={Images.heather} alt="healther honey"></img>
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
              <img src={Images.vector} alt="cart" className="xl:size-4 md:size-3"></img>Add
              to Cart
            </button>
          </div>
          <div className="honey-card relative">
            <ButtonDefault label='New' className='xl:text-[14px] md:text-[10px] hover:text-date bg-date absolute top-5 right-10 xl:w-10 md:w-5 xl:h-5 md:h-3'></ButtonDefault>
            <div className="honey-img">
              <img src={Images.jarrah} alt="Jarrah honey"></img>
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
              <img src={Images.linden} alt="Linden honey"></img>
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
