import React from 'react';
import bannerImg from '../../assets/banner-main.png'
import bannerShadow from '../../assets/bg-shadow.png'

const Banner = () => {
    return (
        <div className="max-w-[1250px] mx-auto mt-10 bg-[#131313] p-10 rounded-[24px]" style={{ backgroundImage: `url(${bannerShadow})` }}>
            <div className='flex justify-center'>
                <img src={bannerImg} alt="" />
            </div>
            <div className='text-center'>
                <h2 className='font-bold text-3xl mb-2 text-white mt-3'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
                <p className='text-white'>Beyond Boundaries Beyond Limits</p>
                <div className= 'mt-2'>
                   <button className='bg-[#E7FE29] py-3 px-5 rounded-[16px] shadow-[0_0_0_1px_yellow] border-4 border-black'>Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;