import { useState } from 'react'

export default function CompGameCard({titulo, genero, precio}) {

    const [fav, setFav] = useState(false);

    return (
        <>
            <h1>{titulo}</h1>
            <p>Género: {genero}</p>
            <p>Precio: ${precio.toFixed(2)}</p>

        <button onClick={() => setFav(!fav)}>
            Like: {fav ? 'Mason' : 'Puto'}
        </button>
        </>
    )
}
