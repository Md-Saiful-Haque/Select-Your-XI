import React, { use } from 'react';
import Players from '../PlayerCard/Players';

const AvailablePlayers = ({ playersPromise , setAvailAbleBalance , availAbleBalance , purchasedPlayers , setPurchasedPlayers }) => {

    const playersData = use(playersPromise)

    return (
        <div className='max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-52'>
            {
                playersData.map(player => <Players purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers} availAbleBalance={availAbleBalance} setAvailAbleBalance={setAvailAbleBalance} player={player}></Players>)
            }
        </div>
    );
};

export default AvailablePlayers;