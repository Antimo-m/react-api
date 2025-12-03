
function CardActor ({actor}) {
    return(
        <div>
            <h2>{actor.name}</h2>
            <p>{actor.birth_year}</p>
            <p>{actor.death_year}</p>
            <p>{actor.nationality}</p>
            <p>{actor.biography}</p>
            <p>{actor.know_for}</p>
            <img src={actor.image} alt={actor.name}/>
        </div>
    )
}

export default CardActor