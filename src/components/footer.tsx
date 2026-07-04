import Images from '#/lib/constant/images'
function Footer() {
  return (
    <div className="w-ful flex flex-col items-center justify-center mb-5">
      <div className="flex gap-3 items-center mb-8">
        <div className="bg-date size-5 rounded-full flex items-center justify-center">
          <img src={Images.facebook} alt="facebook" className="size-3"></img>
        </div>
        <div className="bg-date size-5 rounded-full flex items-center justify-center">
          <img src={Images.instragram} alt="instragram" className="size-3"></img>
        </div>
        <div className="bg-date size-5 rounded-full flex items-center justify-center">
          <img src={Images.twitter} alt="twitter" className="size-3"></img>
        </div>
      </div>
      <img src={Images.footer} alt="footerImg" className='mb-3'></img>
      <p className="text-[12px] text-title">
        © 2020 Qode Interactive All Rights Reserved
      </p>
    </div>
  )
}

export default Footer
