import React, { useState } from 'react';
import userImg from '../../assets/user.png'
import flagImg from '../../assets/report.png'
import { toast } from 'react-toastify';

const Players = ({ player, setAvailAbleBalance, availAbleBalance , purchasedPlayers , setPurchasedPlayers }) => {
    const [isSelected, setisSelected] = useState(false)

    const handlePlayers = (playersData) => {
        const playersPrice = parseInt(playersData.price.split('৳').join('').split(',').join(''))
        if(availAbleBalance < playersPrice){
            toast('not enough coin')
            return
        }
        setisSelected(true)
        setAvailAbleBalance(availAbleBalance - playersPrice)

        setPurchasedPlayers([...purchasedPlayers, playersData])
    }

    return (
        <div className="card bg-base-100 shadow-sm p-4">
            <figure className='w-full'>
                <img
                    src={player.player_image}
                    alt="Shoes" />
            </figure>
            <div className="mt-4">
                <div className='flex'>
                    <img src={userImg} alt="" />
                    <h2 className="card-title ml-2">{player.player_name}</h2>
                </div>
                <div className='flex justify-between items-center mt-2 bg-base-100 shadow-sm pb-3'>
                    <div className='flex gap-2'>
                        <img src={flagImg} alt="" />
                        <span>{player.player_country}</span>
                    </div>
                    <button className='btn'>{player.playing_role}</button>
                </div>
                <div className='font-bold mt-4'>
                    <span>Rating: </span>
                    <span>{player.rating}</span>
                </div>
                <div className='flex justify-between items-center mt-4'>
                    <span className='font-semibold'>{player.batting_style}</span>
                    <span>{player.bowling_style}</span>
                </div>
                <div className="card-actions flex justify-between items-center mt-3">
                    <p className='font-semibold'>Price: {player.price}</p>
                    <button disabled={isSelected} onClick={() => handlePlayers(player)} className="btn">{isSelected === true ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default Players;