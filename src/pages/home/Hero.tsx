import hero from '../../assets/hero.jpg'

export default function Hero() {
  return (
    <div className="relative mx-auto h-[24.25rem] max-w-[90rem]">
      <img src={hero} alt="" className="absolute inset-x-0 top-0 h-[29rem] w-full object-cover object-right opacity-50 lg:object-fill lg:opacity-100" />
      <div className="relative px-4 pt-11 text-white lg:px-18">
        <h1 className="text-5xl/[1.3] font-bold md:text-[4rem]/[5.25rem]">
          Go further.<br /><span className="text-sun">Travel better.</span>
        </h1>
        <div className="mt-2 ml-1 h-1.5 w-40 rounded-full bg-sun" />
        <p className="mt-5 ml-1 max-w-[26.25rem] text-lg font-semibold md:text-xl/7">
          Book travel and take care of your bills and recharges — all in one place.
        </p>
      </div>
    </div>
  )
}
