import Images from '#/lib/constant/images'
function Footer() {
  return (
    <div className="w-ful flex flex-col items-center justify-center md:mb-5 mb-3">
      <div className="flex gap-3 items-center md:mb-8 mb-3">
        <div className="bg-date md:size-5 size-3 rounded-full flex items-center justify-center">
          <img src={Images.facebook} alt="facebook" className="md:size-3 size-2"></img>
        </div>
        <div className="bg-date md:size-5 size-3 rounded-full flex items-center justify-center">
          <img src={Images.instragram} alt="instragram" className="md:size-3 size-2"></img>
        </div>
        <div className="bg-date md:size-5 size-3 rounded-full flex items-center justify-center">
          <img src={Images.twitter} alt="twitter" className="md:size-3 size-2"></img>
        </div>
      </div>
      <img src={Images.footer} alt="footerImg" className='md:mb-3 mb-1 md:w-[40px] w-[30px] md:h-[28px] h-[18px]'></img>
      <p className="md:text-[12px] text-[8px] text-title">
        © 2020 Qode Interactive All Rights Reserved
      </p>
    </div>
  )
}

export default Footer
