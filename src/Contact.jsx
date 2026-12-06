import logo from './assets/checkmark.png'

const Contact = () => {
  return (
    <div className="flex justify-center mb-[50px]">
        <div className="flex rounded-[10px] border-gray-300 border-[2px] gap-[25px] p-[8px_15px] ">
            <div className="flex items-center gap-1">
                <img src={logo} alt="" className='w-[18px] h-[18px] object-contain' />
                <p>tacksontiger@gmail.com</p>
            </div>
            <div className="flex items-center gap-1">
                <img src={logo} alt="" className='w-[18px] h-[18px] object-contain' />
                <p>LinkedIn</p>
            </div>
        </div>
    </div>
  )
}

export default Contact
